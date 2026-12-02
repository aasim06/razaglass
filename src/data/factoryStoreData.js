export const initialCategories = [
  { id: 'CAT-1', name: 'Aluminum Profiles', description: 'Sliding, casement, D-section & Z-frame aluminum sections' },
  { id: 'CAT-2', name: 'Plain & Clear Glass', description: '5mm, 8mm, 10mm & 12mm clear and float glass sheets' },
  { id: 'CAT-3', name: 'Tempered & Tinted Glass', description: 'Toughened, bronze, black & frosted glass panels' },
  { id: 'CAT-4', name: 'Mirrors', description: 'Looking mirrors, bevelled mirrors & decorative sheets' },
  { id: 'CAT-5', name: 'Locks & Handles', description: 'Crescent locks, flush locks, SS door handles & knobs' },
  { id: 'CAT-6', name: 'Rollers & Hinges', description: 'Sliding bearings, floor closers, patch fittings & hinges' },
  { id: 'CAT-7', name: 'Silicone & Sealants', description: 'Clear/black silicone tubes, weather strips & adhesives' },
  { id: 'CAT-8', name: 'Rubber & Beads', description: 'EPDM gaskets, glazing rubber & wool pile weatherseals' },
  { id: 'CAT-9', name: 'Hardware & Fasteners', description: 'Self-tapping screws, rawal plugs, rivets & brackets' },
  { id: 'CAT-10', name: 'Accessories & Film', description: 'Frosted vinyl film, louver blades & aluminum corners' }
];

export const defaultMasterItemNames = [
  { id: 'mst-alu-sliding-4', name: 'Aluminum Sliding Section 4" (18ft)', category: 'Aluminum Profiles', skuCode: 'ALU-SLD-04', unitPrice: 4800, defaultUnit: 'Length', initialStock: 25, minThreshold: 5 },
  { id: 'mst-alu-d-sec', name: 'Aluminum D-Section Door Profile', category: 'Aluminum Profiles', skuCode: 'ALU-DSEC-01', unitPrice: 5200, defaultUnit: 'Length', initialStock: 20, minThreshold: 5 },
  { id: 'mst-alu-z-frame', name: 'Aluminum Z-Frame Casement Section', category: 'Aluminum Profiles', skuCode: 'ALU-ZFRM-01', unitPrice: 3900, defaultUnit: 'Length', initialStock: 30, minThreshold: 6 },
  { id: 'mst-alu-c-channel', name: 'Aluminum U / C Channel 1"', category: 'Aluminum Profiles', skuCode: 'ALU-CHN-01', unitPrice: 1850, defaultUnit: 'Length', initialStock: 40, minThreshold: 8 },
  { id: 'mst-glass-clear-5', name: '5mm Clear Float Glass (Sq.Ft)', category: 'Plain & Clear Glass', skuCode: 'GLS-CLR-05', unitPrice: 180, defaultUnit: 'Sq.Ft', initialStock: 250, minThreshold: 40 },
  { id: 'mst-glass-clear-8', name: '8mm Clear Float Glass (Sq.Ft)', category: 'Plain & Clear Glass', skuCode: 'GLS-CLR-08', unitPrice: 290, defaultUnit: 'Sq.Ft', initialStock: 180, minThreshold: 30 },
  { id: 'mst-glass-temp-12', name: '12mm Tempered Clear Glass (Sq.Ft)', category: 'Tempered & Tinted Glass', skuCode: 'GLS-TMP-12', unitPrice: 520, defaultUnit: 'Sq.Ft', initialStock: 140, minThreshold: 25 },
  { id: 'mst-glass-bronze-5', name: '5mm Bronze Tinted Glass (Sq.Ft)', category: 'Tempered & Tinted Glass', skuCode: 'GLS-BRZ-05', unitPrice: 240, defaultUnit: 'Sq.Ft', initialStock: 120, minThreshold: 20 },
  { id: 'mst-mirror-5', name: '5mm Looking Mirror Sheet (Sq.Ft)', category: 'Mirrors', skuCode: 'MIR-STD-05', unitPrice: 230, defaultUnit: 'Sq.Ft', initialStock: 160, minThreshold: 25 },
  { id: 'mst-silicone-clr', name: 'Clear Silicone Sealant Tube 300ml', category: 'Silicone & Sealants', skuCode: 'SIL-CLR-01', unitPrice: 650, defaultUnit: 'Tube', initialStock: 48, minThreshold: 10 },
  { id: 'mst-silicone-blk', name: 'Black Structural Silicone Tube', category: 'Silicone & Sealants', skuCode: 'SIL-BLK-01', unitPrice: 720, defaultUnit: 'Tube', initialStock: 36, minThreshold: 8 },
  { id: 'mst-roller-hd', name: 'Heavy Duty Sliding Window Roller', category: 'Rollers & Hinges', skuCode: 'HRD-ROL-01', unitPrice: 450, defaultUnit: 'Pair', initialStock: 45, minThreshold: 10 },
  { id: 'mst-floor-closer', name: 'Hydraulic Floor Machine / Door Closer', category: 'Rollers & Hinges', skuCode: 'HRD-FLR-01', unitPrice: 6800, defaultUnit: 'Set', initialStock: 10, minThreshold: 3 },
  { id: 'mst-patch-set', name: 'Stainless Steel Glass Patch Fitting Set', category: 'Rollers & Hinges', skuCode: 'HRD-PTC-01', unitPrice: 4200, defaultUnit: 'Set', initialStock: 12, minThreshold: 3 },
  { id: 'mst-crescent-lock', name: 'Aluminum Window Crescent Lock', category: 'Locks & Handles', skuCode: 'LCK-CRS-01', unitPrice: 380, defaultUnit: 'PCS', initialStock: 50, minThreshold: 10 },
  { id: 'mst-ss-handle', name: 'SS Glass Door Pull Handle (24")', category: 'Locks & Handles', skuCode: 'HND-SS-24', unitPrice: 3200, defaultUnit: 'Pair', initialStock: 15, minThreshold: 4 },
  { id: 'mst-epdm-bead', name: 'EPDM Glazing Rubber Gasket Roll', category: 'Rubber & Beads', skuCode: 'RBR-EPD-01', unitPrice: 2200, defaultUnit: 'Roll', initialStock: 14, minThreshold: 3 },
  { id: 'mst-screw-box', name: 'Self-Tapping Screws & Rawal Plugs Box', category: 'Hardware & Fasteners', skuCode: 'FST-SCR-01', unitPrice: 950, defaultUnit: 'Box', initialStock: 35, minThreshold: 8 },
  { id: 'mst-frost-film', name: 'Frosted Architectural Glass Film', category: 'Accessories & Film', skuCode: 'ACC-FLM-01', unitPrice: 120, defaultUnit: 'Sq.Ft', initialStock: 200, minThreshold: 30 }
];

export const defaultStoreItems = [
  { id: 'ITEM-1', name: 'Aluminum Sliding Section 4" (18ft)', itemCode: 'ALU-SLD-04', category: 'Aluminum Profiles', unit: 'Length', remainingStock: 25, totalStock: 25, unitPrice: 4800, totalBillAmount: 120000, minLevel: 5, rackLocation: 'Rack A-1' },
  { id: 'ITEM-2', name: 'Aluminum D-Section Door Profile', itemCode: 'ALU-DSEC-01', category: 'Aluminum Profiles', unit: 'Length', remainingStock: 20, totalStock: 20, unitPrice: 5200, totalBillAmount: 104000, minLevel: 5, rackLocation: 'Rack A-2' },
  { id: 'ITEM-3', name: 'Aluminum Z-Frame Casement Section', itemCode: 'ALU-ZFRM-01', category: 'Aluminum Profiles', unit: 'Length', remainingStock: 30, totalStock: 30, unitPrice: 3900, totalBillAmount: 117000, minLevel: 6, rackLocation: 'Rack A-3' },
  { id: 'ITEM-4', name: '5mm Clear Float Glass (Sq.Ft)', itemCode: 'GLS-CLR-05', category: 'Plain & Clear Glass', unit: 'Sq.Ft', remainingStock: 250, totalStock: 250, unitPrice: 180, totalBillAmount: 45000, minLevel: 40, rackLocation: 'Glass Stand 1' },
  { id: 'ITEM-5', name: '12mm Tempered Clear Glass (Sq.Ft)', itemCode: 'GLS-TMP-12', category: 'Tempered & Tinted Glass', unit: 'Sq.Ft', remainingStock: 140, totalStock: 140, unitPrice: 520, totalBillAmount: 72800, minLevel: 25, rackLocation: 'Glass Stand 2' },
  { id: 'ITEM-6', name: '5mm Looking Mirror Sheet (Sq.Ft)', itemCode: 'MIR-STD-05', category: 'Mirrors', unit: 'Sq.Ft', remainingStock: 160, totalStock: 160, unitPrice: 230, totalBillAmount: 36800, minLevel: 25, rackLocation: 'Mirror Rack 1' },
  { id: 'ITEM-7', name: 'Clear Silicone Sealant Tube 300ml', itemCode: 'SIL-CLR-01', category: 'Silicone & Sealants', unit: 'Tube', remainingStock: 48, totalStock: 48, unitPrice: 650, totalBillAmount: 31200, minLevel: 10, rackLocation: 'Shelf B-1' },
  { id: 'ITEM-8', name: 'Heavy Duty Sliding Window Roller', itemCode: 'HRD-ROL-01', category: 'Rollers & Hinges', unit: 'Pair', remainingStock: 45, totalStock: 45, unitPrice: 450, totalBillAmount: 20250, minLevel: 10, rackLocation: 'Hardware Bin 1' },
  { id: 'ITEM-9', name: 'Hydraulic Floor Machine / Door Closer', itemCode: 'HRD-FLR-01', category: 'Rollers & Hinges', unit: 'Set', remainingStock: 10, totalStock: 10, unitPrice: 6800, totalBillAmount: 68000, minLevel: 3, rackLocation: 'Shelf B-3' },
  { id: 'ITEM-10', name: 'Aluminum Window Crescent Lock', itemCode: 'LCK-CRS-01', category: 'Locks & Handles', unit: 'PCS', remainingStock: 50, totalStock: 50, unitPrice: 380, totalBillAmount: 19000, minLevel: 10, rackLocation: 'Hardware Bin 2' },
  { id: 'ITEM-11', name: 'EPDM Glazing Rubber Gasket Roll', itemCode: 'RBR-EPD-01', category: 'Rubber & Beads', unit: 'Roll', remainingStock: 14, totalStock: 14, unitPrice: 2200, totalBillAmount: 30800, minLevel: 3, rackLocation: 'Rack C-1' }
];

export const initialStoreItems = defaultStoreItems;

export const initialUsageLogs = [];

export const initialVendors = [];

export const initialMachineSales = [];
