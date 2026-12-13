import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'
import type { DailyLog, WeightLog, UserProfile, MealKey } from '../types'
import { todayKey } from './dateHelpers'
import { bmrDeficitFor, goalDeficitFor } from './dailyLog'

export async function exportToExcel(
  logs: DailyLog[],
  weightLogs: WeightLog[],
  profile: UserProfile
): Promise<void> {
  const wb = new ExcelJS.Workbook()

  // ── SHEET 1: Daily Calorie ─────────────────────────────────────
  const sheet1 = wb.addWorksheet('Daily Calorie')

  sheet1.columns = [
    { header: 'Date',          key: 'date',       width: 14 },
    { header: 'Coffee',        key: 'coffee',     width: 10 },
    { header: 'Breakfast',     key: 'breakfast',  width: 12 },
    { header: 'Lunch',         key: 'lunch',      width: 10 },
    { header: 'Snacks',        key: 'snacks',     width: 10 },
    { header: 'Dinner',        key: 'dinner',     width: 10 },
    { header: 'Others',        key: 'others',     width: 10 },
    { header: 'Total',         key: 'total',      width: 10 },
    { header: 'Deficit (BMR)', key: 'deficitBMR', width: 15 },
    { header: 'Max Deficit',   key: 'deficitMax', width: 14 },
  ]

  const headerRow = sheet1.getRow(1)
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2E7D32' } }
    cell.alignment = { horizontal: 'center' }
    cell.border = { bottom: { style: 'medium', color: { argb: 'FF1B5E20' } } }
  })

  const deficitBMR = (l: DailyLog) => bmrDeficitFor(l, profile.bmrKcal)
  const deficitMax = (l: DailyLog) => goalDeficitFor(l, profile.dailyGoalKcal)

  logs.forEach((log, i) => {
    const row = sheet1.addRow({
      date: log.date,
      coffee: log.coffee,
      breakfast: log.breakfast,
      lunch: log.lunch,
      snacks: log.snacks,
      dinner: log.dinner,
      others: log.others,
      total: log.total,
      deficitBMR: deficitBMR(log),
      deficitMax: deficitMax(log),
    })

    const bgColor = i % 2 === 0 ? 'FFF1F8E9' : 'FFFFFFFF'
    row.eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } }
    })

    const defBMRCell = row.getCell('deficitBMR')
    const defMaxCell = row.getCell('deficitMax')
    ;[defBMRCell, defMaxCell].forEach((cell) => {
      const val = cell.value as number
      cell.font = { color: { argb: val >= 0 ? 'FF2E7D32' : 'FFC62828' } }
    })
  })

  const totalDeficit = logs.reduce((s, l) => s + deficitMax(l), 0)
  const totalDeficitBMR = logs.reduce((s, l) => s + deficitBMR(l), 0)
  const targetDeficit = (profile.currentWeightKg - profile.targetWeightKg) * 7700

  const summaryData: (string | number)[][] = [
    ['', '', 'Summary'],
    ['', '', 'Total Deficit (kcal)', totalDeficit],
    ['', '', 'Total Deficit (BMR)',  totalDeficitBMR],
    ['', '', 'Target Deficit',       Math.round(targetDeficit)],
    ['', '', 'Target Left',          Math.round(targetDeficit - totalDeficit)],
    ['', '', 'Deficit in kg',        parseFloat((totalDeficit / 7700).toFixed(3))],
    ['', '', 'Target left in kg',    parseFloat(((targetDeficit - totalDeficit) / 7700).toFixed(3))],
  ]

  summaryData.forEach((rowData, i) => {
    const r = sheet1.getRow(i + 1)
    rowData.forEach((val, j) => {
      if (val !== '') r.getCell(12 + j).value = val
    })
  })

  const categories: MealKey[] = ['coffee', 'breakfast', 'lunch', 'snacks', 'dinner', 'others']
  // A document means the day was logged, even at 0 kcal; unlogged days have no document
  const validLogs = logs
  const avgRow = sheet1.getRow(10)
  avgRow.getCell(12).value = 'Averages'
  categories.forEach((cat, i) => {
    const avg = validLogs.length
      ? Math.round(validLogs.reduce((s, l) => s + l[cat], 0) / validLogs.length)
      : 0
    sheet1.getRow(11 + i).getCell(12).value = cat.charAt(0).toUpperCase() + cat.slice(1)
    sheet1.getRow(11 + i).getCell(13).value = avg
  })

  // ── SHEET 2: Weight Log ────────────────────────────────────────
  const sheet2 = wb.addWorksheet('Weight Log')
  sheet2.columns = [
    { header: 'Date',       key: 'date',   width: 14 },
    { header: 'Weight (kg)', key: 'weight', width: 15 },
  ]
  const wHeaderRow = sheet2.getRow(1)
  wHeaderRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1565C0' } }
    cell.alignment = { horizontal: 'center' }
  })
  weightLogs.forEach((wl) => {
    sheet2.addRow({ date: wl.date, weight: wl.weightKg })
  })

  // ── SHEET 3: Summary ──────────────────────────────────────────
  const sheet3 = wb.addWorksheet('Summary')
  const avgIntake = validLogs.length
    ? Math.round(validLogs.reduce((s, l) => s + l.total, 0) / validLogs.length)
    : 0
  const summaryRows: (string | number)[][] = [
    ['Profile', ''],
    ['Name',            profile.name],
    ['BMR (kcal/day)',  profile.bmrKcal],
    ['TDEE (kcal/day)', profile.tdeeKcal],
    ['Daily Goal',      profile.dailyGoalKcal],
    ['Current Weight',  `${profile.currentWeightKg} kg`],
    ['Target Weight',   `${profile.targetWeightKg} kg`],
    ['', ''],
    ['Progress', ''],
    ['Days Tracked',    validLogs.length],
    ['Total Deficit',   `${totalDeficit} kcal`],
    ['Deficit in kg',   `${parseFloat((totalDeficit / 7700).toFixed(2))} kg`],
    ['Target Deficit',  `${Math.round(targetDeficit)} kcal`],
    ['Target Left',     `${Math.round(targetDeficit - totalDeficit)} kcal`],
    ['', ''],
    ['Averages', ''],
    ['Avg Daily Intake', `${avgIntake} kcal`],
  ]
  sheet3.columns = [{ width: 22 }, { width: 20 }]
  summaryRows.forEach((r) => {
    const row = sheet3.addRow(r)
    if (r[1] === '') {
      row.getCell(1).font = { bold: true, size: 12 }
    }
  })

  const buffer = await wb.xlsx.writeBuffer()
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  saveAs(blob, `calorie_tracker_export_${todayKey()}.xlsx`)
}
