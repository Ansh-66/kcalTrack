# Food Search Fix — KcalTrack

## Context

The calorie tracker app (`calorie-tracker-spec.md`) has a gap in its food search:
- The local DB (`southIndianFoods.ts`) only covers South Indian foods
- Nutritionix API is US-focused and has poor coverage of Indian regional dishes and packaged brands (Parle-G, Maggi, Britannia, Haldiram's, etc.)
- Searching for North Indian dishes or packaged Indian food returns no results

## What to implement

Four changes are needed. Implement all of them.

---

## Change 1 — Rename and expand the food database

**Rename:** `src/data/southIndianFoods.ts` → `src/data/indianFoods.ts`

**Rename the export:** `southIndianFoods` → `indianFoods`

**Rename the interface export if present:** keep `FoodItem` interface as-is.

**Append the following North Indian entries** to the existing array (do not remove any existing South Indian entries):

```typescript
// ══════════════════════════════════════════════════════════════════
// NORTH INDIAN FOODS
// Source: IFCT 2017 (Indian Food Composition Tables) and NIN 2016
// ══════════════════════════════════════════════════════════════════

// ── BREAKFAST ────────────────────────────────────────────────────
{ id: 'ni_001', name: 'Aloo Paratha (1 piece, ~120g)',                    kcal: 300, serving: '1 piece (~120g)',          category: 'breakfast', source: 'IFCT2017' },
{ id: 'ni_002', name: 'Gobi Paratha (1 piece, ~110g)',                    kcal: 270, serving: '1 piece (~110g)',          category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_003', name: 'Paneer Paratha (1 piece, ~115g)',                  kcal: 305, serving: '1 piece (~115g)',          category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_004', name: 'Mooli Paratha / Radish Paratha (1 piece, ~110g)', kcal: 250, serving: '1 piece (~110g)',          category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_005', name: 'Methi Paratha (1 piece, ~80g)',                    kcal: 210, serving: '1 piece (~80g)',           category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_006', name: 'Poori (1 piece, ~40g, fried)',                     kcal: 155, serving: '1 piece (~40g)',           category: 'breakfast', source: 'IFCT2017' },
{ id: 'ni_007', name: 'Poori Bhaji (2 pooris + 1 cup aloo bhaji)',       kcal: 430, serving: '2 pooris + 1 cup bhaji',  category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_008', name: 'Chole Bhature (1 bhatura + 1 cup chole)',         kcal: 490, serving: '1 bhatura + 1 cup',        category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_009', name: 'Bhatura (1 piece, ~90g)',                          kcal: 270, serving: '1 piece (~90g)',           category: 'breakfast', source: 'IFCT2017' },
{ id: 'ni_010', name: 'Besan Chilla / Gram Flour Pancake (1 piece)',      kcal: 145, serving: '1 piece (~80g)',           category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_011', name: 'Moong Dal Chilla (1 piece, ~80g)',                 kcal: 130, serving: '1 piece (~80g)',           category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_012', name: 'Halwa Puri (1 puri + 1/2 cup halwa)',             kcal: 390, serving: '1 puri + ½ cup halwa',    category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_013', name: 'Sooji / Rava Halwa (1/2 cup, ~100g)',             kcal: 245, serving: '½ cup (~100g)',            category: 'breakfast', source: 'IFCT2017' },
{ id: 'ni_014', name: 'Namkeen Seviyan / Savoury Vermicelli (1 cup)',    kcal: 200, serving: '1 cup (~180g)',            category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_015', name: 'Sweet Seviyan / Vermicelli Kheer (1 cup)',        kcal: 240, serving: '1 cup (~200ml)',           category: 'breakfast', source: 'NIN2016'  },

// ── RICE DISHES ──────────────────────────────────────────────────
{ id: 'ni_016', name: 'Jeera Rice (1 cup, ~200g)',                        kcal: 220, serving: '1 cup (~200g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_017', name: 'Pulao / Veg Pulao (1 cup, ~200g)',                 kcal: 240, serving: '1 cup (~200g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_018', name: 'Matar Pulao (1 cup, ~200g)',                       kcal: 250, serving: '1 cup (~200g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_019', name: 'Khichdi (1 cup, ~200g)',                           kcal: 208, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_020', name: 'Moong Dal Khichdi (1 cup, ~200g)',                 kcal: 195, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_021', name: 'Rajma Chawal (1 cup rajma + 1 cup rice)',          kcal: 376, serving: '1 cup rajma + 1 cup rice', category: 'lunch',   source: 'NIN2016'  },
{ id: 'ni_022', name: 'Chole Chawal (1 cup chole + 1 cup rice)',          kcal: 390, serving: '1 cup chole + 1 cup rice', category: 'lunch',   source: 'NIN2016'  },
{ id: 'ni_023', name: 'Dal Chawal (1 cup dal + 1 cup rice)',              kcal: 340, serving: '1 cup dal + 1 cup rice',  category: 'lunch',    source: 'NIN2016'  },

// ── BREADS ───────────────────────────────────────────────────────
{ id: 'ni_024', name: 'Tandoori Roti (1 piece, ~60g)',                    kcal: 150, serving: '1 piece (~60g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_025', name: 'Missi Roti / Besan Roti (1 piece, ~50g)',          kcal: 138, serving: '1 piece (~50g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_026', name: 'Rumali Roti (1 piece, ~50g)',                      kcal: 120, serving: '1 piece (~50g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_027', name: 'Kulcha (1 piece, ~80g)',                           kcal: 210, serving: '1 piece (~80g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_028', name: 'Amritsari Kulcha (1 piece, ~100g)',                kcal: 270, serving: '1 piece (~100g)',          category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_029', name: 'Lachha Paratha (1 piece, ~70g)',                   kcal: 220, serving: '1 piece (~70g)',           category: 'dinner',    source: 'NIN2016'  },

// ── DALS ─────────────────────────────────────────────────────────
{ id: 'ni_030', name: 'Dal Makhani (1 cup, ~200g)',                       kcal: 198, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_031', name: 'Dal Tadka / Yellow Dal (1 cup, ~200g)',            kcal: 150, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_032', name: 'Dal Fry (1 cup, ~200g)',                           kcal: 165, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_033', name: 'Chana Dal (1 cup, ~200g)',                         kcal: 180, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_034', name: 'Moong Dal (1 cup, ~200g)',                         kcal: 140, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_035', name: 'Masoor Dal / Red Lentil (1 cup, ~200g)',           kcal: 145, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_036', name: 'Urad Dal (1 cup, ~200g)',                          kcal: 160, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_037', name: 'Rajma / Kidney Bean Curry (1 cup, ~200g)',         kcal: 170, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_038', name: 'Chole / Chana Masala (1 cup, ~200g)',              kcal: 195, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_039', name: 'Kadala Curry / Black Chickpea Curry (1 cup)',      kcal: 185, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_040', name: 'Lobiya / Black-Eyed Pea Curry (1 cup, ~200g)',    kcal: 155, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },

// ── PANEER DISHES ────────────────────────────────────────────────
{ id: 'ni_041', name: 'Paneer Butter Masala (1 cup, ~200g)',              kcal: 310, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_042', name: 'Palak Paneer (1 cup, ~200g)',                      kcal: 220, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_043', name: 'Matar Paneer (1 cup, ~200g)',                      kcal: 230, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_044', name: 'Shahi Paneer (1 cup, ~200g)',                      kcal: 330, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_045', name: 'Kadai Paneer (1 cup, ~200g)',                      kcal: 270, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_046', name: 'Paneer Bhurji (1 cup, ~180g)',                     kcal: 265, serving: '1 cup (~180g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_047', name: 'Paneer Tikka (3 pieces, ~90g)',                    kcal: 190, serving: '3 pieces (~90g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_048', name: 'Paneer (raw, ~50g)',                               kcal: 130, serving: '50g',                    category: 'others',    source: 'IFCT2017' },

// ── CHICKEN DISHES ───────────────────────────────────────────────
{ id: 'ni_049', name: 'Butter Chicken / Murgh Makhani (1 cup, ~200g)',   kcal: 290, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_050', name: 'Kadai Chicken (1 cup, ~200g)',                     kcal: 260, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_051', name: 'Chicken Tikka Masala (1 cup, ~200g)',              kcal: 280, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_052', name: 'Saag Chicken / Palak Chicken (1 cup, ~200g)',     kcal: 215, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_053', name: 'Chicken Korma (1 cup, ~200g)',                     kcal: 310, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_054', name: 'Chicken Do Pyaza (1 cup, ~200g)',                  kcal: 250, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_055', name: 'Tandoori Chicken (2 pieces, ~150g)',               kcal: 225, serving: '2 pieces (~150g)',        category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_056', name: 'Chicken Tikka (3 pieces, ~90g)',                   kcal: 162, serving: '3 pieces (~90g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_057', name: 'Reshmi Kabab (2 pieces, ~80g)',                    kcal: 185, serving: '2 pieces (~80g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_058', name: 'Seekh Kabab (2 pieces, ~80g)',                     kcal: 175, serving: '2 pieces (~80g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_059', name: 'Chicken Handi (1 cup, ~200g)',                     kcal: 285, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_060', name: 'Chicken Keema (1 cup, ~200g)',                     kcal: 295, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },

// ── MUTTON DISHES ────────────────────────────────────────────────
{ id: 'ni_061', name: 'Mutton Rogan Josh (1 cup, ~200g)',                 kcal: 310, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_062', name: 'Mutton Korma (1 cup, ~200g)',                      kcal: 335, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_063', name: 'Mutton Keema (1 cup, ~200g)',                      kcal: 310, serving: '1 cup (~200g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_064', name: 'Mutton Seekh Kabab (2 pieces, ~80g)',              kcal: 195, serving: '2 pieces (~80g)',         category: 'snacks',    source: 'NIN2016'  },

// ── VEGETABLE DISHES ─────────────────────────────────────────────
{ id: 'ni_065', name: 'Aloo Gobi (1 cup, ~180g)',                         kcal: 120, serving: '1 cup (~180g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_066', name: 'Aloo Matar (1 cup, ~200g)',                        kcal: 145, serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_067', name: 'Aloo Jeera / Jeera Aloo (1 cup, ~180g)',          kcal: 155, serving: '1 cup (~180g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_068', name: 'Bhindi Masala / Okra Masala (1 cup, ~150g)',       kcal: 105, serving: '1 cup (~150g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_069', name: 'Baingan Bharta (1 cup, ~180g)',                    kcal: 110, serving: '1 cup (~180g)',           category: 'dinner',    source: 'IFCT2017' },
{ id: 'ni_070', name: 'Saag Aloo (1 cup, ~200g)',                         kcal: 130, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_071', name: 'Mix Veg Sabzi (1 cup, ~180g)',                     kcal: 115, serving: '1 cup (~180g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_072', name: 'Lauki / Bottle Gourd Sabzi (1 cup, ~200g)',       kcal: 75,  serving: '1 cup (~200g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_073', name: 'Karela / Bitter Gourd Sabzi (1 cup, ~150g)',      kcal: 88,  serving: '1 cup (~150g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_074', name: 'Tinda / Apple Gourd Sabzi (1 cup, ~180g)',        kcal: 72,  serving: '1 cup (~180g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_075', name: 'Pumpkin Sabzi / Kaddu (1 cup, ~180g)',            kcal: 90,  serving: '1 cup (~180g)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_076', name: 'Arbi / Taro Root Sabzi (1 cup, ~180g)',           kcal: 165, serving: '1 cup (~180g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_077', name: 'Sarson Ka Saag (1 cup, ~200g)',                    kcal: 130, serving: '1 cup (~200g)',           category: 'dinner',    source: 'NIN2016'  },
{ id: 'ni_078', name: 'Makki Ki Roti (1 piece, ~60g)',                    kcal: 145, serving: '1 piece (~60g)',          category: 'dinner',    source: 'IFCT2017' },

// ── CHAAT & STREET FOOD ──────────────────────────────────────────
{ id: 'ni_079', name: 'Golgappa / Pani Puri (6 pieces)',                  kcal: 140, serving: '6 pieces',               category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_080', name: 'Bhel Puri (1 plate, ~100g)',                       kcal: 136, serving: '1 plate (~100g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_081', name: 'Dahi Puri (6 pieces)',                             kcal: 195, serving: '6 pieces',               category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_082', name: 'Sev Puri (1 plate, ~100g)',                        kcal: 210, serving: '1 plate (~100g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_083', name: 'Papdi Chaat (1 plate, ~120g)',                     kcal: 250, serving: '1 plate (~120g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_084', name: 'Dahi Bhalla (2 pieces + dahi)',                    kcal: 210, serving: '2 bhallas + dahi',       category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_085', name: 'Aloo Tikki (1 piece, ~80g)',                       kcal: 148, serving: '1 piece (~80g)',          category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_086', name: 'Aloo Tikki Chaat (1 plate)',                       kcal: 290, serving: '1 plate',                category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_087', name: 'Kachori (1 piece, ~60g)',                          kcal: 182, serving: '1 piece (~60g)',          category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_088', name: 'Raj Kachori (1 piece)',                            kcal: 340, serving: '1 piece',                category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_089', name: 'Samosa Chaat (1 samosa + chaat)',                  kcal: 310, serving: '1 samosa + chaat',       category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_090', name: 'Corn Chaat (1 cup, ~100g)',                        kcal: 160, serving: '1 cup (~100g)',           category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_091', name: 'Matar Kulcha (1 kulcha + 1/2 cup matar)',         kcal: 310, serving: '1 kulcha + ½ cup matar', category: 'snacks',    source: 'NIN2016'  },

// ── GUJARATI / WESTERN INDIAN ────────────────────────────────────
{ id: 'ni_092', name: 'Dhokla (2 pieces, ~80g)',                          kcal: 140, serving: '2 pieces (~80g)',         category: 'snacks',    source: 'IFCT2017' },
{ id: 'ni_093', name: 'Khandvi (4 pieces, ~60g)',                         kcal: 105, serving: '4 pieces (~60g)',         category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_094', name: 'Thepla (1 piece, ~60g)',                           kcal: 130, serving: '1 piece (~60g)',          category: 'breakfast', source: 'NIN2016'  },
{ id: 'ni_095', name: 'Fafda (30g)',                                       kcal: 125, serving: '30g',                    category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_096', name: 'Gathiya (30g)',                                     kcal: 138, serving: '30g',                    category: 'snacks',    source: 'NIN2016'  },
{ id: 'ni_097', name: 'Sev (30g)',                                         kcal: 148, serving: '30g',                    category: 'snacks',    source: 'IFCT2017' },
{ id: 'ni_098', name: 'Undhiyu (1 cup, ~200g)',                           kcal: 185, serving: '1 cup (~200g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_099', name: 'Dal Baati (1 baati + 1/2 cup dal)',               kcal: 370, serving: '1 baati + ½ cup dal',    category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_100', name: 'Dabeli (1 piece)',                                  kcal: 210, serving: '1 piece',                category: 'snacks',    source: 'NIN2016'  },

// ── BIRYANI & RICE ───────────────────────────────────────────────
{ id: 'ni_101', name: 'Hyderabadi Chicken Biryani (1 cup, ~250g)',        kcal: 395, serving: '1 cup (~250g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_102', name: 'Hyderabadi Mutton Biryani (1 cup, ~250g)',         kcal: 430, serving: '1 cup (~250g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_103', name: 'Dum Biryani Veg (1 cup, ~220g)',                   kcal: 305, serving: '1 cup (~220g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_104', name: 'Egg Biryani (1 cup, ~230g)',                       kcal: 360, serving: '1 cup (~230g)',           category: 'lunch',     source: 'NIN2016'  },
{ id: 'ni_105', name: 'Prawn Biryani (1 cup, ~240g)',                     kcal: 375, serving: '1 cup (~240g)',           category: 'lunch',     source: 'NIN2016'  },

// ── SOUPS & LIGHT ────────────────────────────────────────────────
{ id: 'ni_106', name: 'Tomato Soup (1 bowl, ~240ml)',                      kcal: 90,  serving: '1 bowl (240ml)',          category: 'others',    source: 'IFCT2017' },
{ id: 'ni_107', name: 'Sweet Corn Soup (1 bowl, ~240ml)',                  kcal: 105, serving: '1 bowl (240ml)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_108', name: 'Dal Shorba (1 bowl, ~240ml)',                       kcal: 95,  serving: '1 bowl (240ml)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_109', name: 'Kadhi (1 cup, ~200ml)',                             kcal: 115, serving: '1 cup (200ml)',           category: 'lunch',     source: 'IFCT2017' },
{ id: 'ni_110', name: 'Kadhi Pakora (1 cup kadhi + 2 pakoras)',           kcal: 195, serving: '1 cup kadhi + 2 pakoras', category: 'lunch',    source: 'NIN2016'  },

// ── SWEETS & MITHAI ──────────────────────────────────────────────
{ id: 'ni_111', name: 'Rasgulla (1 piece, ~50g)',                         kcal: 107, serving: '1 piece (~50g)',          category: 'others',    source: 'IFCT2017' },
{ id: 'ni_112', name: 'Rasmalai (1 piece, ~60g)',                         kcal: 125, serving: '1 piece (~60g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_113', name: 'Gajar Halwa / Carrot Halwa (1/2 cup, ~100g)',     kcal: 198, serving: '½ cup (~100g)',           category: 'others',    source: 'NIN2016'  },
{ id: 'ni_114', name: 'Sooji Halwa / Semolina Halwa (1/2 cup, ~100g)',   kcal: 245, serving: '½ cup (~100g)',           category: 'others',    source: 'IFCT2017' },
{ id: 'ni_115', name: 'Besan Barfi (1 piece, ~35g)',                      kcal: 155, serving: '1 piece (~35g)',          category: 'others',    source: 'IFCT2017' },
{ id: 'ni_116', name: 'Kaju Katli (1 piece, ~25g)',                       kcal: 118, serving: '1 piece (~25g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_117', name: 'Motichoor Ladoo (1 piece, ~40g)',                  kcal: 165, serving: '1 piece (~40g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_118', name: 'Boondi Ladoo (1 piece, ~40g)',                     kcal: 170, serving: '1 piece (~40g)',          category: 'others',    source: 'IFCT2017' },
{ id: 'ni_119', name: 'Peda (1 piece, ~30g)',                             kcal: 115, serving: '1 piece (~30g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_120', name: 'Kalakand (1 piece, ~50g)',                         kcal: 155, serving: '1 piece (~50g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_121', name: 'Kheer (1 cup, ~200ml)',                            kcal: 190, serving: '1 cup (200ml)',           category: 'others',    source: 'IFCT2017' },
{ id: 'ni_122', name: 'Phirni (1/2 cup, ~120g)',                         kcal: 145, serving: '½ cup (~120g)',           category: 'others',    source: 'NIN2016'  },
{ id: 'ni_123', name: 'Imarti (1 piece, ~50g)',                           kcal: 160, serving: '1 piece (~50g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_124', name: 'Balushahi (1 piece, ~40g)',                        kcal: 175, serving: '1 piece (~40g)',          category: 'others',    source: 'NIN2016'  },
{ id: 'ni_125', name: 'Pinni (1 piece, ~40g)',                            kcal: 195, serving: '1 piece (~40g)',          category: 'others',    source: 'NIN2016'  },

// ── BEVERAGES ────────────────────────────────────────────────────
{ id: 'ni_126', name: 'Lassi Sweet (1 glass, ~250ml)',                    kcal: 165, serving: '1 glass (250ml)',         category: 'coffee',    source: 'IFCT2017' },
{ id: 'ni_127', name: 'Lassi Salted / Plain (1 glass, ~250ml)',           kcal: 98,  serving: '1 glass (250ml)',         category: 'coffee',    source: 'IFCT2017' },
{ id: 'ni_128', name: 'Masala Chaas / Spiced Buttermilk (1 glass)',      kcal: 35,  serving: '1 glass (200ml)',         category: 'coffee',    source: 'IFCT2017' },
{ id: 'ni_129', name: 'Thandai (1 glass, ~250ml)',                        kcal: 210, serving: '1 glass (250ml)',         category: 'coffee',    source: 'NIN2016'  },
{ id: 'ni_130', name: 'Aam Panna / Raw Mango Drink (1 glass)',           kcal: 70,  serving: '1 glass (240ml)',         category: 'coffee',    source: 'NIN2016'  },
{ id: 'ni_131', name: 'Shikanji / Nimbu Pani with sugar (1 glass)',      kcal: 65,  serving: '1 glass (240ml)',         category: 'coffee',    source: 'NIN2016'  },
{ id: 'ni_132', name: 'Rose Sharbat / Rooh Afza (1 glass)',              kcal: 100, serving: '1 glass (240ml)',         category: 'coffee',    source: 'NIN2016'  },
{ id: 'ni_133', name: 'Milk (full fat, 1 glass, ~250ml)',                 kcal: 155, serving: '1 glass (250ml)',         category: 'coffee',    source: 'IFCT2017' },
{ id: 'ni_134', name: 'Milk (toned, 1 glass, ~250ml)',                    kcal: 118, serving: '1 glass (250ml)',         category: 'coffee',    source: 'IFCT2017' },
{ id: 'ni_135', name: 'Haldi Doodh / Turmeric Milk (1 glass)',           kcal: 145, serving: '1 glass (250ml)',         category: 'coffee',    source: 'NIN2016'  },
```

**Update all imports** across the codebase: anywhere `southIndianFoods` is imported, change it to import `indianFoods` from `../data/indianFoods` (adjust relative path as needed).

---

## Change 2 — Create Open Food Facts service

**Create new file:** `src/services/openFoodFactsService.ts`

This API is free, requires no API key, and has strong coverage of Indian packaged foods (Parle-G, Maggi, Britannia, Haldiram's, MTR, Amul, ITC, Nestle India, Patanjali, etc.).

```typescript
// src/services/openFoodFactsService.ts

const OFF_BASE = 'https://world.openfoodfacts.org'

export interface OFFResult {
  id: string
  name: string
  kcal: number
  serving: string
  brand: string
  source: 'openfoodfacts'
}

export async function searchOpenFoodFacts(query: string): Promise<OFFResult[]> {
  const params = new URLSearchParams({
    search_terms: query,
    search_simple: '1',
    action: 'process',
    json: '1',
    page_size: '10',
    tagtype_0: 'countries',
    tag_contains_0: 'contains',
    tag_0: 'india',
    fields: 'id,product_name,brands,nutriments,serving_size,quantity',
  })

  const res = await fetch(`${OFF_BASE}/cgi/search.pl?${params}`)
  if (!res.ok) return []

  const data = await res.json()

  return (data.products ?? [])
    .filter((p: any) => {
      const kcal =
        p.nutriments?.['energy-kcal_serving'] ??
        p.nutriments?.['energy-kcal_100g']
      return p.product_name && kcal && kcal > 0
    })
    .map((p: any): OFFResult => {
      const kcalPerServing = p.nutriments?.['energy-kcal_serving']
      const kcalPer100g   = p.nutriments?.['energy-kcal_100g']
      const serving       = p.serving_size ?? '100g'

      return {
        id:      `off_${p.id}`,
        name:    p.product_name,
        kcal:    Math.round(kcalPerServing ?? kcalPer100g),
        serving: kcalPerServing ? serving : '100g',
        brand:   p.brands ?? '',
        source:  'openfoodfacts',
      }
    })
}
```

---

## Change 3 — Update `useFoodSearch.ts` to 4-tier search

Replace the existing search logic with a 4-tier priority system:

1. `custom_foods` — user's saved foods (instant, Firestore cache)
2. `indianFoods` — local DB covering South + North Indian dishes (instant)
3. `openFoodFacts` — Indian packaged/branded foods (debounced, 500ms)
4. `nutritionix` — global fallback (debounced, 500ms, runs in parallel with tier 3)

```typescript
// src/hooks/useFoodSearch.ts

import { useState, useEffect } from 'react'
import { indianFoods } from '../data/indianFoods'
import { searchOpenFoodFacts } from '../services/openFoodFactsService'
import { searchNutritionix } from '../services/nutritionixService'
import { useLogStore } from '../store/logStore'
import type { MealKey, FoodResult } from '../types' // adjust import path as needed

export function useFoodSearch(query: string, mealCategory: MealKey) {
  const [results, setResults] = useState<FoodResult[]>([])
  const [loading, setLoading] = useState(false)

  const customFoods = useLogStore((s) => s.customFoods)

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }

    const q = query.toLowerCase()

    // Tier 1 — custom foods (instant)
    const customMatches = customFoods
      .filter((f) => f.name.toLowerCase().includes(q))
      .map((f) => ({ ...f, source: 'custom' as const }))

    // Tier 2 — local Indian DB (instant)
    const dbMatches = indianFoods
      .filter((f) => f.name.toLowerCase().includes(q))
      .map((f) => ({ ...f, source: 'ifct' as const }))

    // Show instant results immediately
    setResults([...customMatches, ...dbMatches])

    // Tier 3 + 4 — API calls (debounced, run in parallel)
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const [offResult, nxResult] = await Promise.allSettled([
          searchOpenFoodFacts(query),
          searchNutritionix(query),
        ])

        const packaged =
          offResult.status === 'fulfilled'
            ? offResult.value.map((r) => ({ ...r, source: 'openfoodfacts' as const }))
            : []

        const general =
          nxResult.status === 'fulfilled'
            ? nxResult.value.map((r) => ({ ...r, source: 'nutritionix' as const }))
            : []

        // Append API results below the instant results
        setResults((prev) => [...prev, ...packaged, ...general])
      } finally {
        setLoading(false)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [query, customFoods])

  return { results, loading }
}
```

**Note:** If the existing `FoodResult` type does not include `'openfoodfacts'` as a valid source, add it to the union type wherever `FoodResult` is defined (likely `src/types/index.ts` or similar).

---

## Change 4 — Update `FoodResultCard.tsx` with new badge and brand subtitle

Add `'openfoodfacts'` to the source badge map and render the brand name as a subtitle when the source is Open Food Facts.

```tsx
// In src/components/log/FoodResultCard.tsx

const SOURCE_BADGES: Record<string, { label: string; className: string }> = {
  custom:        { label: '📝 My Food',       className: 'bg-blue-100 text-blue-800'   },
  ifct:          { label: '✅ IFCT Verified',  className: 'bg-green-100 text-green-800' },
  openfoodfacts: { label: '📦 Packaged',       className: 'bg-purple-100 text-purple-800' },
  nutritionix:   { label: '⚠️ Estimate',       className: 'bg-yellow-100 text-yellow-800' },
}
```

For `openfoodfacts` results, render the brand name below the food name:

```tsx
// Inside the FoodResultCard component JSX, after the food name:
{result.source === 'openfoodfacts' && result.brand && (
  <p className="text-xs text-gray-500">{result.brand}</p>
)}
```

---

---

## Change 5 — Add deduplication to `useFoodSearch.ts`

**Problem:** The same food (e.g. "Idli") can appear from both the local DB and Open Food Facts, showing two entries for the same item.

**Fix:** After merging results from all tiers, run a deduplication pass. Higher-priority tiers always win (`custom > ifct > openfoodfacts > nutritionix`).

Add the following utility functions inside `useFoodSearch.ts` (above the hook):

```typescript
// Normalize a food name down to its 1–2 most significant words for comparison.
// "Masala Dosa (1 piece, ~130g)" → "masala dosa"
// "Idli - Rice Cake" → "idli rice"
function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')   // strip punctuation and brackets
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter((w) => w.length > 2)     // drop short words: "of", "in", "1", "40g"
    .slice(0, 2)                     // keep first two significant words
    .join(' ')
}

// Returns true if two food names refer to the same dish.
function isDuplicate(a: string, b: string): boolean {
  const na = normalizeName(a)
  const nb = normalizeName(b)
  if (!na || !nb) return false
  return na === nb || na.includes(nb) || nb.includes(na)
}

// Dedup a results array, keeping first occurrence (highest priority wins).
function deduplicateResults(results: FoodResult[]): FoodResult[] {
  const seen: string[] = []
  return results.filter((result) => {
    const alreadySeen = seen.some((seenName) => isDuplicate(result.name, seenName))
    if (!alreadySeen) seen.push(result.name)
    return !alreadySeen
  })
}
```

Then apply `deduplicateResults` at both points where `setResults` is called inside the hook:

```typescript
// After instant results:
setResults(deduplicateResults([...customMatches, ...dbMatches]))

// After API results arrive:
setResults((prev) => deduplicateResults([...prev, ...packaged, ...general]))
```

**How priority is preserved:** The array is always ordered `custom → ifct → openfoodfacts → nutritionix` before dedup runs, so the first occurrence of any dish is always from the highest-priority source. Lower-priority duplicates are silently dropped.

| Search | Local DB result | OFF result | Winner |
|---|---|---|---|
| "idli" | Idli (1 piece, ~40g) | Idli - Rice Cake | Local (IFCT) |
| "dosa" | Plain Dosa (1 piece) | Dosa Plain | Local (IFCT) |
| "parle-g" | *(no match)* | Parle-G Biscuits | OFF (passes through) |
| "maggi" | *(no match)* | Maggi 2-Minute Noodles | OFF (passes through) |

---

## Summary of files to create / modify

| Action | File |
|---|---|
| Rename + expand | `src/data/southIndianFoods.ts` → `src/data/indianFoods.ts` |
| Create | `src/services/openFoodFactsService.ts` |
| Update | `src/hooks/useFoodSearch.ts` |
| Update | `src/components/log/FoodResultCard.tsx` |
| Update | All files that import from `southIndianFoods` |

---

## Verification checklist

After implementing, confirm:

- [ ] Searching "paneer" returns multiple North Indian paneer dishes instantly from local DB
- [ ] Searching "aloo" returns aloo paratha, aloo gobi, aloo matar, aloo tikki etc.
- [ ] Searching "dal" returns dal makhani, dal tadka, dal fry, moong dal etc.
- [ ] Searching "parle" or "maggi" returns packaged food results from Open Food Facts
- [ ] Searching "idli" shows only ONE result — the local DB entry, not a duplicate from OFF
- [ ] Searching "dosa" shows only ONE result per dosa variant
- [ ] Purple "📦 Packaged" badge appears on Open Food Facts results
- [ ] Brand name (e.g. "Parle Products") appears as subtitle on packaged results
- [ ] All existing South Indian foods still appear correctly
- [ ] No TypeScript errors (`npm run tsc --noEmit`)
- [ ] No broken imports referencing `southIndianFoods`
