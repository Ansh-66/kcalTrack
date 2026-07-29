export interface FoodItem {
  id: string
  name: string
  kcal: number
  serving: string
  category: 'coffee' | 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'others'
  source: 'IFCT2017' | 'NIN2016'
}

export const indianFoods: FoodItem[] = [
  // ══════════════════════════════════════════════════════════════════
  // SOUTH INDIAN FOODS
  // Source: IFCT 2017 (Indian Food Composition Tables) and NIN 2016
  // ══════════════════════════════════════════════════════════════════

  // ── BEVERAGES / COFFEE ──────────────────────────────────────────
  { id: 'si_001', name: 'Filter Coffee with milk and sugar (1 cup, 150ml)', kcal: 57,  serving: '1 cup (150ml)',   category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_002', name: 'Filter Coffee, no sugar (1 cup, 150ml)',           kcal: 30,  serving: '1 cup (150ml)',   category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_003', name: 'Masala Chai with milk and sugar (1 cup)',          kcal: 55,  serving: '1 cup (150ml)',   category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_004', name: 'Buttermilk / Chaas, plain (1 glass, 200ml)',       kcal: 30,  serving: '1 glass (200ml)', category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_005', name: 'Fresh Coconut Water (1 glass, 240ml)',             kcal: 46,  serving: '1 glass (240ml)', category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_006', name: 'Fresh Lime Water, salted (1 glass, 240ml)',        kcal: 15,  serving: '1 glass (240ml)', category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_007', name: 'Fresh Lime Water, sweet (1 glass, 240ml)',         kcal: 60,  serving: '1 glass (240ml)', category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_008', name: 'Mango Lassi (1 glass, 250ml)',                     kcal: 160, serving: '1 glass (250ml)', category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_009', name: 'Plain Lassi / Sweet Lassi (1 glass, 250ml)',       kcal: 118, serving: '1 glass (250ml)', category: 'coffee',    source: 'IFCT2017' },

  // ── BREAKFAST ───────────────────────────────────────────────────
  { id: 'si_010', name: 'Idli (1 piece, ~40g)',                             kcal: 58,  serving: '1 piece (~40g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_011', name: 'Plain Dosa (1 piece, ~80g)',                       kcal: 133, serving: '1 piece (~80g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_012', name: 'Masala Dosa (1 piece, ~130g with filling)',        kcal: 215, serving: '1 piece (~130g)', category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_013', name: 'Rava Dosa (1 piece, ~80g)',                        kcal: 148, serving: '1 piece (~80g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_014', name: 'Set Dosa (1 piece, ~70g)',                         kcal: 116, serving: '1 piece (~70g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_015', name: 'Uttapam (1 piece, ~100g)',                         kcal: 175, serving: '1 piece (~100g)', category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_016', name: 'Upma (1 cup cooked, ~180g)',                       kcal: 220, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_017', name: 'Ven Pongal / Khara Pongal (1 cup, ~180g)',         kcal: 268, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_018', name: 'Sweet Pongal / Sakkarai Pongal (1 cup, ~180g)',    kcal: 315, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_019', name: 'Poha / Aval Upma (1 cup cooked, ~160g)',           kcal: 244, serving: '1 cup (~160g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_020', name: 'Appam (1 piece, ~60g)',                            kcal: 75,  serving: '1 piece (~60g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_021', name: 'Puttu (1 serving, ~100g)',                         kcal: 175, serving: '100g',            category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_022', name: 'Pesarattu / Green Moong Dosa (1 piece, ~80g)',     kcal: 95,  serving: '1 piece (~80g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_023', name: 'Kuzhi Paniyaram / Paddu (1 piece, ~30g)',          kcal: 63,  serving: '1 piece (~30g)',  category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_024', name: 'Idiyappam / String Hoppers (1 piece, ~35g)',       kcal: 65,  serving: '1 piece (~35g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_025', name: 'Semiya Upma / Vermicelli Upma (1 cup, ~180g)',     kcal: 210, serving: '1 cup (~180g)',   category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_026', name: 'Rava Idli (1 piece, ~45g)',                        kcal: 72,  serving: '1 piece (~45g)',  category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_027', name: 'Egg Dosa / Mutta Dosa (1 piece, ~110g)',           kcal: 198, serving: '1 piece (~110g)', category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_028', name: 'Bread (1 slice, ~30g, white)',                     kcal: 78,  serving: '1 slice (~30g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_029', name: 'Bread Omelette (2 slices + 2 eggs)',               kcal: 310, serving: '2 slices + 2 eggs', category: 'breakfast', source: 'NIN2016' },
  { id: 'si_030', name: 'Boiled Egg (1 large, ~50g)',                       kcal: 78,  serving: '1 egg (~50g)',    category: 'breakfast', source: 'IFCT2017' },

  // ── LUNCH MAINS ─────────────────────────────────────────────────
  { id: 'si_031', name: 'Steamed White Rice (1 cup cooked, ~200g)',         kcal: 206, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_032', name: 'Steamed Brown Rice (1 cup cooked, ~195g)',         kcal: 215, serving: '1 cup (~195g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_033', name: 'Curd Rice (1 cup, ~220g)',                         kcal: 198, serving: '1 cup (~220g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_034', name: 'Bisibelebath (1 cup, ~220g)',                      kcal: 230, serving: '1 cup (~220g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_035', name: 'Tamarind Rice / Puliyodarai (1 cup, ~200g)',       kcal: 280, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_036', name: 'Lemon Rice (1 cup, ~200g)',                        kcal: 260, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_037', name: 'Tomato Rice (1 cup, ~200g)',                       kcal: 250, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_038', name: 'Coconut Rice (1 cup, ~200g)',                      kcal: 290, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_039', name: 'Vangi Bath / Brinjal Rice (1 cup, ~200g)',         kcal: 255, serving: '1 cup (~200g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_040', name: 'Vegetable Biryani (1 cup, ~220g)',                 kcal: 300, serving: '1 cup (~220g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_041', name: 'Chicken Biryani (1 cup, ~250g, mid estimate)',     kcal: 390, serving: '1 cup (~250g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_042', name: 'Mutton Biryani (1 cup, ~250g, mid estimate)',      kcal: 420, serving: '1 cup (~250g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_043', name: 'Sambar (1 cup, ~240ml)',                           kcal: 93,  serving: '1 cup (240ml)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_044', name: 'Rasam (1 cup, ~240ml)',                            kcal: 35,  serving: '1 cup (240ml)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_045', name: 'Plain Curd / Yogurt (1 cup, ~200g)',               kcal: 98,  serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_046', name: 'Papad / Appalam (1 piece, fried, ~10g)',           kcal: 48,  serving: '1 piece (~10g)',  category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_047', name: 'Mango Pickle / Avakkai (1 tsp, ~10g)',             kcal: 20,  serving: '1 tsp (~10g)',    category: 'lunch',     source: 'NIN2016'  },

  // ── CURRIES & GRAVIES ────────────────────────────────────────────
  { id: 'si_048', name: 'Dal / Parippu (1 cup, ~200g)',                     kcal: 150, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_049', name: 'Kootu / Vegetable Kootu (1 cup, ~180g)',           kcal: 135, serving: '1 cup (~180g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_050', name: 'Poriyal / Dry Vegetable Stir Fry (1 cup, ~150g)', kcal: 105, serving: '1 cup (~150g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_051', name: 'Avial (1 cup, ~180g)',                             kcal: 155, serving: '1 cup (~180g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_052', name: 'Chicken Curry (1 cup, ~200g)',                     kcal: 240, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_053', name: 'Mutton Curry (1 cup, ~200g)',                      kcal: 280, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_054', name: 'Fish Curry (1 cup, ~200g)',                        kcal: 195, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_055', name: 'Egg Curry (1 cup, ~200g)',                         kcal: 185, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_056', name: 'Rajma / Kidney Bean Curry (1 cup, ~200g)',         kcal: 170, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_057', name: 'Chana Masala (1 cup, ~200g)',                      kcal: 195, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },

  // ── DINNER / BREAD ───────────────────────────────────────────────
  { id: 'si_058', name: 'Chapati / Roti (1 piece, ~40g, no ghee)',          kcal: 104, serving: '1 piece (~40g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_059', name: 'Chapati with ghee (1 piece, ~45g)',                kcal: 140, serving: '1 piece (~45g)',  category: 'dinner',    source: 'NIN2016'  },
  { id: 'si_060', name: 'Paratha plain (1 piece, ~60g)',                    kcal: 180, serving: '1 piece (~60g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_061', name: 'Paratha stuffed aloo (1 piece, ~100g)',            kcal: 260, serving: '1 piece (~100g)', category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_062', name: 'Kerala Parotta (1 piece, ~80g)',                   kcal: 260, serving: '1 piece (~80g)',  category: 'dinner',    source: 'NIN2016'  },
  { id: 'si_063', name: 'Naan (1 piece, ~90g)',                             kcal: 270, serving: '1 piece (~90g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_064', name: 'Puri (1 piece, ~40g, fried)',                      kcal: 155, serving: '1 piece (~40g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_065', name: 'Bhatura (1 piece, ~80g)',                          kcal: 240, serving: '1 piece (~80g)',  category: 'dinner',    source: 'IFCT2017' },

  // ── SNACKS ───────────────────────────────────────────────────────
  { id: 'si_066', name: 'Medu Vada (1 piece, ~60g)',                        kcal: 97,  serving: '1 piece (~60g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_067', name: 'Murukku (1 piece, ~15g)',                          kcal: 78,  serving: '1 piece (~15g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_068', name: 'Bajji / Pakora (1 piece, ~30g)',                   kcal: 75,  serving: '1 piece (~30g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_069', name: 'Banana Chips (10 chips, ~30g)',                    kcal: 155, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_070', name: 'Ribbon Pakoda (30g)',                              kcal: 148, serving: '30g',             category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_071', name: 'Thattai / Thattu Vadai (1 piece, ~15g)',           kcal: 62,  serving: '1 piece (~15g)',  category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_072', name: 'Mixture / Bombay Mix (30g)',                       kcal: 140, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_073', name: 'Sundal / Boiled Chickpea Snack (1 cup, ~100g)',    kcal: 150, serving: '1 cup (~100g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_074', name: 'Samosa (1 piece, ~60g)',                           kcal: 155, serving: '1 piece (~60g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_075', name: 'Bonda (1 piece, ~50g)',                            kcal: 110, serving: '1 piece (~50g)',  category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_076', name: 'Boiled Peanuts (30g)',                             kcal: 99,  serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_077', name: 'Roasted Peanuts (30g)',                            kcal: 167, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_078', name: 'Boiled Corn / Makai (1 medium cob, ~90g)',         kcal: 99,  serving: '1 cob (~90g)',    category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_079', name: 'Ripe Banana / Nendran (1 medium, ~120g)',          kcal: 116, serving: '1 banana (~120g)', category: 'snacks',   source: 'IFCT2017' },
  { id: 'si_080', name: 'Mango (1 cup sliced, ~165g)',                      kcal: 107, serving: '1 cup (~165g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_081', name: 'Guava (1 medium, ~100g)',                          kcal: 68,  serving: '1 medium (~100g)', category: 'snacks',   source: 'IFCT2017' },
  { id: 'si_082', name: 'Watermelon (1 cup cubed, ~150g)',                  kcal: 46,  serving: '1 cup (~150g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_083', name: 'Jackfruit (1 cup pieces, ~165g)',                  kcal: 157, serving: '1 cup (~165g)',   category: 'snacks',    source: 'IFCT2017' },

  // ── SWEETS / DESSERT ─────────────────────────────────────────────
  { id: 'si_084', name: 'Kheer / Payasam (1 cup, ~200ml)',                  kcal: 215, serving: '1 cup (200ml)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_085', name: 'Halwa (1 cup, ~150g)',                             kcal: 330, serving: '1 cup (~150g)',   category: 'others',    source: 'IFCT2017' },
  { id: 'si_086', name: 'Ladoo / Besan Ladoo (1 piece, ~40g)',              kcal: 175, serving: '1 piece (~40g)',  category: 'others',    source: 'IFCT2017' },
  { id: 'si_087', name: 'Gulab Jamun (1 piece, ~40g)',                      kcal: 133, serving: '1 piece (~40g)',  category: 'others',    source: 'IFCT2017' },
  { id: 'si_088', name: 'Mysore Pak (1 piece, ~40g)',                       kcal: 180, serving: '1 piece (~40g)',  category: 'others',    source: 'NIN2016'  },
  { id: 'si_089', name: 'Jalebi (2 pieces, ~40g)',                          kcal: 149, serving: '2 pieces (~40g)', category: 'others',    source: 'IFCT2017' },

  // ── COMMON EVERYDAY OTHERS ───────────────────────────────────────
  { id: 'si_090', name: 'Ghee (1 tsp, ~5g)',                                kcal: 45,  serving: '1 tsp (~5g)',     category: 'others',    source: 'IFCT2017' },
  { id: 'si_091', name: 'Coconut Chutney (2 tbsp, ~30g)',                   kcal: 60,  serving: '2 tbsp (~30g)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_092', name: 'Tomato Chutney (2 tbsp, ~30g)',                    kcal: 35,  serving: '2 tbsp (~30g)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_093', name: 'Pickle / Achar (1 tsp, ~10g)',                     kcal: 20,  serving: '1 tsp (~10g)',    category: 'others',    source: 'NIN2016'  },
  { id: 'si_094', name: 'Boiled Potato (1 medium, ~150g)',                  kcal: 130, serving: '1 medium (~150g)', category: 'others',   source: 'IFCT2017' },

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
]
