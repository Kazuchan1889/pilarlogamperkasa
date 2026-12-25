// Structured catalog split cleanly into:
// 1. finishedProducts (Barang Jadi: Furnace TXL, Industrial Heaters, Thermocouples/RTD, Precision Spare Parts)
// 2. engineeringServices (Jasa Teknik: Die-Casting Overhaul, Automation & Retrofit, Robotics & Servo, Repair Platen & Machining)

export const productCategories = [
  { id: 'all', label: { id: 'Semua Barang Jadi', en: 'All Finished Products' } },
  { id: 'furnace', label: { id: 'Aluminum Holding Furnace', en: 'Aluminum Holding Furnace' } },
  { id: 'heaters', label: { id: 'Industrial Heaters', en: 'Industrial Heaters' } },
  { id: 'sensors', label: { id: 'Thermocouple & RTD', en: 'Thermocouple & RTD' } },
  { id: 'spareparts', label: { id: 'Spare Parts & Additional Platen', en: 'Spare Parts & Additional Platen' } },
];

export const serviceCategories = [
  { id: 'all', label: { id: 'Semua Jasa Teknik', en: 'All Engineering Services' } },
  { id: 'overhaul', label: { id: 'Overhaul Die-Casting', en: 'Die-Casting Overhaul' } },
  { id: 'automation', label: { id: 'Otomasi & Retrofit Panel', en: 'Automation & Panel Retrofit' } },
  { id: 'robotics', label: { id: 'Robot, Servo & Inverter', en: 'Robotics, Servo & Drives' } },
  { id: 'machining', label: { id: 'Repair Platen & Machining', en: 'Platen Repair & Machining' } },
];

export const txlFurnaceModels = [
  { model: 'TXL-700VIH', capacity: '700', unitPower: '11', heaterPower: '11', heaters: '1' },
  { model: 'TXL-1100VIH', capacity: '1,100', unitPower: '16', heaterPower: '8', heaters: '2' },
  { model: 'TXL-1500VIH', capacity: '1,500', unitPower: '24', heaterPower: '12', heaters: '2' },
  { model: 'TXL-2000VIH', capacity: '2,000', unitPower: '36', heaterPower: '18', heaters: '2' },
];

export const furnaceComparison = [
  {
    factor: { id: 'Perpindahan Panas', en: 'Heat Transfer' },
    radiant: { id: 'Panas radiasi dari bagian atas', en: 'Radiant heat from above' },
    immersion: { id: 'Transfer panas langsung di dalam logam cair', en: 'Direct transfer within molten metal' },
  },
  {
    factor: { id: 'Penggunaan Energi', en: 'Energy Use' },
    radiant: { id: 'Sebagian panas terserap ruang/atap tungku', en: 'Heat absorbed by furnace space / roof' },
    immersion: { id: 'Kehilangan panas tak langsung lebih kecil; potensi kWh lebih hemat', en: 'Less indirect loss; lower holding kWh potential' },
  },
  {
    factor: { id: 'Keseragaman Suhu', en: 'Temperature' },
    radiant: { id: 'Berpotensi menimbulkan gradien suhu atas-ke-bawah', en: 'May develop upper-to-lower bath gradients' },
    immersion: { id: 'Mendukung suhu logam cair yang lebih merata', en: 'Can support more uniform bath temperature' },
  },
  {
    factor: { id: 'Dross / Oksidasi', en: 'Dross / Oxidation' },
    radiant: { id: 'Pemanasan permukaan dapat meningkatkan potensi oksidasi', en: 'Surface heating may increase oxidation potential' },
    immersion: { id: 'Mengurangi pemanasan permukaan berlebih / dross', en: 'May reduce excessive surface heating / dross' },
  },
  {
    factor: { id: 'Pemulihan Suhu', en: 'Recovery' },
    radiant: { id: 'Dapat memakan waktu lebih lama tergantung tungku', en: 'May take longer, depending on furnace' },
    immersion: { id: 'Pemulihan suhu responsif setelah transfer logam', en: 'Responsive recovery after metal transfer' },
  },
  {
    factor: { id: 'Perawatan', en: 'Maintenance' },
    radiant: { id: 'Heater atas umumnya mudah diakses', en: 'Top-mounted heater generally accessible' },
    immersion: { id: 'Heater tercelup memerlukan jadwal inspeksi terencana', en: 'Immersed heater needs planned inspection' },
  },
];

export const thermocoupleAlloys = [
  { type: 'T', group: 'Base', material: 'Copper & Constantan', range: '-200°C to 350°C' },
  { type: 'J', group: 'Base', material: 'Iron & Constantan', range: '0°C to 750°C' },
  { type: 'E', group: 'Base', material: 'Chromel & Constantan', range: '-200°C to 900°C' },
  { type: 'K', group: 'Base', material: 'Chromel & Alumel', range: '-200°C to 1250°C' },
  { type: 'N', group: 'Base', material: 'Nicrosil & Nisil', range: '-270°C to 1300°C' },
  { type: 'S', group: 'Noble', material: '90% Platinum + 10% Rhodium & Platinum', range: '0°C to 1450°C' },
  { type: 'R', group: 'Noble', material: '87% Platinum + 13% Rhodium & Platinum', range: '0°C to 1450°C' },
  { type: 'B', group: 'Noble', material: '70% Pt + 30% Rh & 94% Pt + 6% Rh', range: '650°C to 1700°C' },
  { type: 'C', group: 'Refractory', material: '95% Tungsten + 5% Rhenium & 74% W + 26% Re', range: '0°C to 2320°C' },
];

export const finishedProducts = [
  {
    id: 'txl-holding-furnace',
    category: 'furnace',
    brand: 'PLP THERMIQ',
    code: 'TXL-700VIH – 2000VIH',
    featured: true,
    name: {
      id: 'Aluminum Holding Furnace — TXL Series',
      en: 'Aluminum Holding Furnace — TXL Series',
    },
    shortDesc: {
      id: 'Tungku penahan aluminium listrik hemat energi dengan teknologi Horizontal Immersion Heater, insulasi berlapis, dan kontrol PLC/PID.',
      en: 'Energy-saving electric aluminum holding furnace using horizontal immersion heating technology, layered insulation, and PLC/PID regulation.',
    },
    fullDesc: {
      id: 'Konsep PLP THERMIQ memadukan transfer panas langsung ke dalam lelehan aluminium dengan konstruksi dinding insulasi (Outer Steel Casing, Microporous Insulation, dan Non-Wetting Board) sehingga menekan kehilangan panas ke lingkungan kerja dan menjaga suhu luar bodi di kisaran ~60°C.',
      en: 'The PLP THERMIQ design combines direct heat transfer inside molten aluminum with multi-layer furnace insulation (Outer Steel Casing, Microporous Insulation, and Non-Wetting Board) to reduce ambient heat loss and maintain approx. ~60°C external casing temperature.',
    },
    image: '/images/products/txl-furnace.png',
    secondaryImage: '/images/products/txl-comparison.png',
    highlightMetric: '700 – 2,000 kg',
    specs: [
      { label: { id: 'Konfigurasi Pemanas', en: 'Heater Configuration' }, value: 'Horizontal Immersion Heater' },
      { label: { id: 'Kapasitas Aluminium', en: 'Holding Capacity' }, value: '700 / 1,100 / 1,500 / 2,000 kg' },
      { label: { id: 'Daya Unit', en: 'Unit Power' }, value: '11 kW – 36 kW (1–2 Heaters)' },
      { label: { id: 'Kontrol Suhu', en: 'Process Control' }, value: 'PLC / PID Regulation' },
      { label: { id: 'Suhu Bodi Eksternal', en: 'External Body Temp.' }, value: '~60°C (target/typical under defined operation)' },
      { label: { id: 'Konstruksi Dinding', en: 'Lining Construction' }, value: 'Outer Steel Casing + Microporous Insulation + Non-Wetting Board' },
    ],
    isTxlFurnace: true,
  },
  {
    id: 'metallic-coil-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-MC',
    featured: false,
    name: {
      id: 'Metallic & Coil Heating Elements',
      en: 'Metallic & Coil Heating Elements',
    },
    shortDesc: {
      id: 'Elemen pemanas tubular, bersirip, datar, dan koil kepadatan tinggi untuk oven industri, tangki celup, hot runner, hingga mesin press.',
      en: 'Metal-sheathed tubular, finned, flat, and high-density coil heating elements for industrial ovens, immersion tanks, hot runners, and presses.',
    },
    fullDesc: {
      id: 'Elemen pemanas logam memanfaatkan kawat resistansi berlapis logam (Stainless Steel, Incoloy) untuk pemanasan konduksi, konveksi, atau radiasi. Varian koil & micro-tubular mendukung ruang sempit hingga 750°C dengan opsi thermocouple terintegrasi, serta elemen koil keramik hingga 1200°C.',
      en: 'Metallic elements use rugged metal-sheathed resistance wires for conductive, convective, or radiant heating. Coil and micro-tubular variants provide low-profile high-density heating up to 750°C for tight spaces, while ceramic-sheathed coil heaters reach up to 1200°C.',
    },
    image: '/images/products/heater-metallic-coil.png',
    highlightMetric: 'Up to 1200°C',
    specs: [
      { label: { id: 'Tipe Metallic', en: 'Metallic Types' }, value: 'Tubular, Finned Tubular, Flat, Wire' },
      { label: { id: 'Sheath Metallic', en: 'Metallic Sheath' }, value: 'Stainless Steel, Incoloy (Ø 10, 12, 14 mm, custom)' },
      { label: { id: 'Penampang Koil', en: 'Coil Cross-Section' }, value: 'Round (e.g. 3 mm), Square (3×3 mm), Rectangular' },
      { label: { id: 'Insulasi / Sheath Koil', en: 'Coil Sheath Material' }, value: 'High-temp Steatite / Alumina Ceramic' },
      { label: { id: 'Suhu Maksimum', en: 'Max Temperature' }, value: 'Up to 1200°C (Micro-tubular up to 750°C)' },
    ],
  },
  {
    id: 'bundle-rod-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-BR',
    featured: false,
    name: {
      id: 'Bundle Rod Heaters',
      en: 'Bundle Rod Heaters',
    },
    shortDesc: {
      id: 'Sistem pemanas daya tinggi tipe bundel berinsulator keramik untuk tungku industri skala besar dan fasilitas heat treatment.',
      en: 'High-power heavy-gauge metallic bundle heating systems suspended by ceramic insulators for large industrial furnaces and heat-treatment.',
    },
    fullDesc: {
      id: 'Dirancang untuk tungku industri besar, oven produksi, dan tangki berkapasitas tinggi dengan output panas radiasi bebas yang merata, tahan lama, serta mudah dipasang maupun dirawat pada dinding atau atap tungku.',
      en: 'Engineered for large-scale industrial furnaces, ovens, and heavy tank heating, delivering high free-radiating heat output with rugged efficiency and accessible roof or wall installation.',
    },
    image: '/images/products/heater-bundle-rod.png',
    highlightMetric: 'Up to 1200°C',
    specs: [
      { label: { id: 'Diameter Kawat Elemen', en: 'Element Diameter' }, value: '3 mm to 10 mm wire standard' },
      { label: { id: 'Material Elemen', en: 'Element Material' }, value: 'High-grade NiCr or FeCrAl Alloys' },
      { label: { id: 'Suhu Maksimum', en: 'Max Temperature' }, value: 'Up to 1200°C' },
      { label: { id: 'Pemasangan', en: 'Mounting Style' }, value: 'Vertical or Horizontal, Flanged or Plug Mount' },
    ],
  },
  {
    id: 'edge-wound-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-EW',
    featured: false,
    name: {
      id: 'Edge Wound Heaters',
      en: 'Edge Wound Heaters',
    },
    shortDesc: {
      id: 'Pemanas pita resistansi berprofil tipis untuk pemanasan aliran udara paksa (ducting), load bank, dan oven konveksi besar.',
      en: 'Continuous ribbon-type resistance wire wound on edge for forced-air duct heating, load banks, and large convection ovens.',
    },
    fullDesc: {
      id: 'Geometri lilitan pita pada sisi tepinya memaksimalkan luas permukaan terhadap aliran udara dengan penurunan tekanan yang sangat rendah, menghasilkan disipasi panas cepat dan seragam.',
      en: 'Edge-wound ribbon geometry maximizes surface area exposed to airflow with minimal pressure drop, delivering rapid, uniform heat transfer for industrial air streams.',
    },
    image: '/images/products/heater-edge-wound.png',
    highlightMetric: 'Up to 950°C',
    specs: [
      { label: { id: 'Material Pita', en: 'Ribbon Material' }, value: 'NiCr 80/20, FeCrAl' },
      { label: { id: 'Material Rangka', en: 'Frame Material' }, value: 'Heavy-duty Stainless Steel, Aluminized Steel, Ceramic' },
      { label: { id: 'Suhu Udara Maks.', en: 'Max Air Temperature' }, value: 'Up to 950°C' },
      { label: { id: 'Konfigurasi', en: 'Configuration' }, value: 'Modular Banks, Custom Frame Sizes' },
    ],
  },
  {
    id: 'sic-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-SIC',
    featured: true,
    name: {
      id: 'SiC Heaters (Silicon Carbide)',
      en: 'SiC Heaters (Silicon Carbide)',
    },
    shortDesc: {
      id: 'Elemen pemanas non-logam silicon carbide kemurnian tinggi untuk suhu tungku ekstrem hingga 1600°C di metalurgi, kaca, dan keramik.',
      en: 'High-density silicon carbide heating elements built for continuous extreme furnace operation up to 1600°C in metallurgy, glass, and ceramics.',
    },
    fullDesc: {
      id: 'Elemen SiC memiliki kekuatan mekanis tinggi, pemanasan cepat, serta ketahanan luar biasa terhadap kejutan termal (thermal shock) dan oksidasi. Tersedia dalam bentuk batang tunggal, U-type, W-type, tubular, hingga berulir.',
      en: 'Recrystallized silicon carbide elements offer superior mechanical strength, rapid heat-up, and high resistance to oxidation and thermal shock across single-rod, U-type, W-type, and tubular profiles.',
    },
    image: '/images/products/heater-sic.png',
    highlightMetric: 'Up to 1600°C',
    specs: [
      { label: { id: 'Suhu Operasi Maks.', en: 'Max Operating Temp.' }, value: 'Up to 1600°C (2912°F)' },
      { label: { id: 'Material', en: 'Material' }, value: 'High-purity recrystallized silicon carbide' },
      { label: { id: 'Bentuk Elemen', en: 'Element Shapes' }, value: 'Single rod, U-type, W-type, tubular, threaded' },
      { label: { id: 'Keunggulan', en: 'Key Properties' }, value: 'Thermal shock resistant, high strength, rapid heat-up' },
      { label: { id: 'Aplikasi', en: 'Applications' }, value: 'Advanced ceramics, glass melting, heat treating, semiconductors' },
    ],
  },
  {
    id: 'band-cartridge-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-BC',
    featured: false,
    name: {
      id: 'Band & Cartridge Heaters',
      en: 'Band & Cartridge Heaters',
    },
    shortDesc: {
      id: 'Cartridge heater tahan getaran untuk cetakan/dies & hot plates, serta band heater jepit untuk barrel ekstruder dan pipa silindris.',
      en: 'High-density swaged cartridge heaters for molds and platens, plus clamp-on band heaters for extruders, pipes, and barrels.',
    },
    fullDesc: {
      id: 'Cartridge heater memakai insulasi MgO terkompaksi agar tahan getaran berat, sementara band heater tersedia dalam konstruksi Mica, Ceramic Knuckle, Mineral Insulated, dan Aluminum dengan diameter kustom.',
      en: 'Compacted MgO cartridge heaters withstand continuous industrial vibration, complemented by customizable mica, ceramic knuckle, MI, and aluminum band heaters.',
    },
    image: '/images/products/heater-band-cartridge.png',
    highlightMetric: 'Up to 760°C',
    specs: [
      { label: { id: 'Diameter Cartridge', en: 'Cartridge Diameter' }, value: '1/8", 1/4", 3/8", 1/2", 5/8", 3/4", Metric' },
      { label: { id: 'Sheath Cartridge', en: 'Cartridge Sheath' }, value: 'SS 304, 316, Incoloy 800, Incoloy 840' },
      { label: { id: 'Suhu Maks. Cartridge', en: 'Cartridge Max Temp.' }, value: 'Up to 760°C (1400°F)' },
      { label: { id: 'Konstruksi Band', en: 'Band Construction' }, value: 'Mica, Ceramic Knuckle, Mineral Insulated, Aluminum' },
      { label: { id: 'Sistem Jepit Band', en: 'Clamping Style' }, value: 'Barrel Nut, Built-in Strap, Spring-Loaded, Wedge' },
    ],
  },
  {
    id: 'ceramic-bobbin-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-CB',
    featured: false,
    name: {
      id: 'Ceramic Bobbin Heaters',
      en: 'Ceramic Bobbin Heaters',
    },
    shortDesc: {
      id: 'Elemen modular terbuka dengan blok keramik steatite/alumina untuk radiant tube dan sumur celup tanpa perlu menguras tangki.',
      en: 'Modular open-coil ceramic bobbin heaters for radiant tubes and immersion wells, enabling easy replacement without draining tanks.',
    },
    fullDesc: {
      id: 'Kawat resistansi NiCr 80/20 atau Kanthal dirangkai pada blok keramik tahan suhu tinggi untuk memanaskan cairan, oli berat, gas, maupun udara secara efisien dengan perawatan penggantian elemen yang sangat praktis.',
      en: 'Heavy-duty NiCr 80/20 or Kanthal wire threaded through interlocking steatite/alumina insulators for heating liquids, heavy oils, gases, and air with zero tank-drainage maintenance.',
    },
    image: '/images/products/heater-ceramic-bobbin.png',
    highlightMetric: 'Ø 30–100+ mm',
    specs: [
      { label: { id: 'Dimensi Diameter', en: 'Dimensions' }, value: 'Custom engineered from 30 mm to 100 mm+ diameter' },
      { label: { id: 'Material Insulator', en: 'Insulator Material' }, value: 'High-temperature Steatite or Alumina Ceramic' },
      { label: { id: 'Kawat Elemen', en: 'Element Wire' }, value: 'NiCr 80/20, Kanthal (FeCrAl Alloys)' },
      { label: { id: 'Tegangan', en: 'Voltage' }, value: '120V, 240V, 480V — Single or Three Phase' },
    ],
  },
  {
    id: 'industrial-air-heaters',
    category: 'heaters',
    brand: 'PLP THERMIQ',
    code: 'HTR-AIR',
    featured: false,
    name: {
      id: 'Industrial Air Heaters',
      en: 'Industrial Air Heaters',
    },
    shortDesc: {
      id: 'Unit pemanas udara terintegrasi (Circulation, Duct, Space Heaters) untuk pengeringan, curing, dan aliran gas proses hingga >1000 kW.',
      en: 'Integrated heavy-duty circulation, duct, and space air heating systems for industrial drying, curing, and process gas streams up to 1000kW+.',
    },
    fullDesc: {
      id: 'Menggabungkan elemen tubular atau finned di dalam housing baja terinsulasi berat untuk transfer panas udara dan gas proses yang aman dan mudah diintegrasikan dengan blower maupun sistem ventilasi pabrik.',
      en: 'Robust tubular or finned elements enclosed in heavily insulated carbon or stainless steel housings for safe integration into industrial blowers and process ducting.',
    },
    image: '/images/products/heater-air.png',
    highlightMetric: '1 kW – 1000+ kW',
    specs: [
      { label: { id: 'Tipe Unit', en: 'Unit Type' }, value: 'Circulation Heaters, Duct Heaters, Space Heaters' },
      { label: { id: 'Material Housing', en: 'Housing Material' }, value: 'Painted Carbon Steel, 304/316 Stainless Steel' },
      { label: { id: 'Output Daya', en: 'Power Output' }, value: '1 kW to over 1000 kW configurations' },
      { label: { id: 'Tekanan Maksimum', en: 'Max Pressure' }, value: 'Up to 1500 PSI (circulation models)' },
    ],
  },
  {
    id: 'sheath-thermocouples',
    category: 'sensors',
    brand: 'PLP THERMIQ',
    code: 'TC-MI',
    featured: false,
    name: {
      id: 'Sheath Thermocouples (Mineral Insulated)',
      en: 'Sheath Thermocouples (Mineral Insulated)',
    },
    shortDesc: {
      id: 'Sensor thermocouple berpelindung logam & bubuk oksida mineral (MI) yang fleksibel, respons cepat, dan tahan getaran tinggi.',
      en: 'Mineral-insulated (MI) metal-sheathed thermocouples combining flexibility, rapid thermal response, and high vibration/pressure durability.',
    },
    fullDesc: {
      id: 'Kawat thermocouple terbungkus selubung logam dan serbuk MgO padat untuk pengukuran suhu akurat pada kondisi tekanan tinggi, suhu ekstrem, dan getaran mesin industri.',
      en: 'Thermocouple conductors encased in protective metallic sheathing with compacted mineral oxide insulation for demanding high-pressure and high-vibration industrial environments.',
    },
    image: '/images/products/tc-sheath.png',
    highlightMetric: 'Type T, J, E, K, N',
    specs: [
      { label: { id: 'Tipe Kalibrasi', en: 'Calibration Type' }, value: 'T, J, E, K, N' },
      { label: { id: 'Ukuran Sheath', en: 'Sheath Diameter' }, value: '0.25, 0.5, 1.0, 1.5, 3.0, 4.5, 6.0, 8.0 mm (custom)' },
      { label: { id: 'Material Sheath', en: 'Sheath / Insulation' }, value: 'SS321, SS316, SS310, HRS 446, Inconel 600, Nimonic, Pyrosil, Platinum' },
      { label: { id: 'Konfigurasi', en: 'Configuration' }, value: 'Simplex, Duplex, Multipoint' },
    ],
    hasThermocoupleTable: true,
  },
  {
    id: 'high-temp-thermocouples',
    category: 'sensors',
    brand: 'PLP THERMIQ',
    code: 'TC-HT',
    featured: false,
    name: {
      id: 'High Temperature Thermocouples',
      en: 'High Temperature Thermocouples',
    },
    shortDesc: {
      id: 'Sensor suhu ekstrem kelas Base Metal, Noble Metal (Platinum-Rhodium), hingga Refractory (Tungsten-Rhenium) mencapai 2320°C.',
      en: 'Extreme-temperature Base Metal, Noble Metal (Pt-Rh), and Refractory (W-Re) thermocouples rated up to 2320°C.',
    },
    fullDesc: {
      id: 'Dirancang khusus menghadapi stres termal kontinu dan atmosfer tungku berat. Pilihan lengkap mulai dari Base Metal yang ekonomis, Noble Metal untuk akurasi & stabilitas jangka panjang, hingga Refractory untuk suhu ultra-tinggi pada ruang vakum/inert.',
      en: 'Engineered for continuous thermal stress in heavy manufacturing and metallurgy — spanning cost-effective Base Metal, high-stability Platinum-Rhodium Noble Metal, and ultra-high-temperature Refractory thermocouples.',
    },
    image: '/images/products/tc-high-temp.png',
    highlightMetric: 'Up to 2320°C',
    specs: [
      { label: { id: 'Base Metal', en: 'Base Metal' }, value: 'Type T, J, E, K, N (up to 1300°C)' },
      { label: { id: 'Noble Metal', en: 'Noble Metal' }, value: 'Type S, R, B — Platinum-Rhodium (up to 1700°C)' },
      { label: { id: 'Refractory Metal', en: 'Refractory Metal' }, value: 'Type C — Tungsten-Rhenium (up to 2320°C)' },
      { label: { id: 'Aplikasi Utama', en: 'Primary Applications' }, value: 'Industrial furnaces, heat treating, vacuum/inert ultra-high temp' },
    ],
    hasThermocoupleTable: true,
  },
  {
    id: 'rtd-sensors',
    category: 'sensors',
    brand: 'PLP THERMIQ',
    code: 'RTD-PT',
    featured: false,
    name: {
      id: 'RTD (Resistance Temperature Detectors)',
      en: 'RTD (Resistance Temperature Detectors)',
    },
    shortDesc: {
      id: 'Sensor resistansi platinum/nikel PT100–PT1000 dengan stabilitas jangka panjang, tersedia tipe Connection Head dan Extension Cable.',
      en: 'Platinum/nickel resistance temperature detectors (PT100–PT1000) offering high stability with connection head or extension cable assemblies.',
    },
    fullDesc: {
      id: 'Elemen resistif dibungkus selubung logam dengan insulasi magnesium oksida (MgO) padat untuk konduktivitas termal optimal, ketahanan getaran, dan pembacaan presisi jangka panjang.',
      en: 'Magnesium-oxide compacted metallic sheath construction delivers high thermal conductivity, vibration resistance, and dependable long-term measurement accuracy.',
    },
    image: '/images/products/rtd-sensor.png',
    highlightMetric: 'PT100 – PT1000',
    specs: [
      { label: { id: 'Tipe Elemen', en: 'Element Type' }, value: 'PT100, PT200, PT500, PT1000' },
      { label: { id: 'Ukuran Sheath', en: 'Sheath Diameter' }, value: '2.0, 3.0, 4.0, 4.7, 5.0, 6.0, 8.0, 10.0 mm (custom)' },
      { label: { id: 'Material Sheath', en: 'Sheath Material' }, value: 'SS304, SS316, SS310, Inconel 600, Hastelloy C-276, etc.' },
      { label: { id: 'Konfigurasi', en: 'Configuration' }, value: 'Simplex, Duplex, Triplex on request' },
      { label: { id: 'Varian Terminasi', en: 'Termination Variants' }, value: 'Connection Head / Extension Cable' },
    ],
  },
  {
    id: 'additional-platen',
    category: 'spareparts',
    brand: 'PLP PRECISION',
    code: 'PLP-AP',
    featured: true,
    name: {
      id: 'Additional Platen Mesin Die-Casting',
      en: 'Die-Casting Additional Platen',
    },
    shortDesc: {
      id: 'Platen tambahan lepas-pasang untuk melindungi platen asli mesin die-casting dan menekan biaya perbaikan jangka panjang.',
      en: 'Removable protective sub-platen engineered to preserve original die-casting machine platens and lower long-term repair costs.',
    },
    fullDesc: {
      id: 'Additional Platen adalah platen tambahan yang dapat dilepas-pasang langsung pada platen asli mesin die-casting. Tujuannya menjaga agar platen asli tetap dalam kondisi prima serta menghemat biaya repair karena cukup melepas dan mengganti additional platen saat aus.',
      en: 'Mounted directly onto the original die-casting machine platen, our removable Additional Platen shields the primary platen surface from wear and dramatically reduces maintenance downtime and overhaul costs.',
    },
    image: '/images/products/additional-platen.jpg',
    secondaryImage: '/images/products/additional-platen-installed.jpg',
    highlightMetric: 'Custom 125T – 800T',
    specs: [
      { label: { id: 'Fungsi Utama', en: 'Primary Function' }, value: 'Melindungi platen asli mesin die-casting / Protects original platen' },
      { label: { id: 'Sistem Pemasangan', en: 'Mounting System' }, value: 'Lepas-pasang presisi (Removable bolt-on)' },
      { label: { id: 'Manfaat Biaya', en: 'Cost Benefit' }, value: 'Menekan biaya & downtime repair platen asli' },
      { label: { id: 'Pemesinan', en: 'Machining' }, value: 'In-house Planer, Milling & Grinding sesuai dimensi mesin' },
    ],
  },
  {
    id: 'diecasting-spare-parts',
    category: 'spareparts',
    brand: 'PLP PRECISION',
    code: 'PLP-SP',
    featured: false,
    name: {
      id: 'Precision Die-Casting Spare Parts',
      en: 'Precision Die-Casting Spare Parts',
    },
    shortDesc: {
      id: 'Fabrikasi komponen mekanikal presisi: Tie Bar, As Ejector, As Injection Rod, Gear Setelan Tie Bar, Bushing & Arm Toggle Pin.',
      en: 'In-house fabricated mechanical components: Tie Bars, Ejector Rods, Injection Rods, Tie-Bar Adjusting Gears, Toggle Bushings & Arms.',
    },
    fullDesc: {
      id: 'Diproduksi langsung di workshop pemesinan PT. Pilar Logam Perkasa dengan standar toleransi ketat untuk menggantikan komponen aus pada berbagai merek mesin die-casting dan mesin industri lainnya.',
      en: 'Manufactured at PT. Pilar Logam Perkasa’s in-house machining facility to strict dimensional tolerances for OEM-grade replacement across major die-casting and industrial machines.',
    },
    image: '/images/products/spareparts-gears.jpg',
    secondaryImage: '/images/products/spareparts-toggle.jpg',
    highlightMetric: 'OEM-Grade Precision',
    specs: [
      { label: { id: 'Komponen Poros', en: 'Shaft Components' }, value: 'Tie Bar, As Ejector, As Injection Rod' },
      { label: { id: 'Komponen Transmisi', en: 'Drive & Gear Parts' }, value: 'Gear Setelan Tie Bar, Coupling & Nut Assemblies' },
      { label: { id: 'Komponen Toggle', en: 'Toggle Assemblies' }, value: 'Bushing Toggle Pin & Tie Bar, Arm Toggle Pin' },
      { label: { id: 'Kualitas Produksi', en: 'Production QA' }, value: 'In-house Lathe, Milling, Grinding & Line Boring' },
    ],
  },
];

export const engineeringServices = [
  {
    id: 'overhaul-diecasting',
    category: 'overhaul',
    brand: 'PLP ENGINEERING',
    code: 'SVC-OVH',
    featured: true,
    name: {
      id: 'Overhaul Mesin Die-Casting (HPDC & LPDC)',
      en: 'Die-Casting Machine Overhaul (HPDC & LPDC)',
    },
    shortDesc: {
      id: 'Rekondisi menyeluruh mekanikal, hidrolik, dan elektrikal mesin High-Pressure & Low-Pressure Die Casting kapasitas 125–800 TON.',
      en: 'Comprehensive mechanical, hydraulic, and electrical reconditioning for High-Pressure & Low-Pressure Die Casting machines (125–800 TON).',
    },
    fullDesc: {
      id: 'Tim teknis kami berpengalaman menangani pembongkaran total, penggantian bushing/pin/tie bar, perataan platen, peremajaan sistem hidrolik, hingga komisioning ulang mesin HPDC maupun LPDC agar kembali mencapai presisi dan keandalan produksi optimal.',
      en: 'Our field and workshop technicians perform full teardown, toggle/tie-bar/bushing refurbishment, platen squaring, hydraulic renewal, and recommissioning for HPDC and LPDC machines to restore factory-grade repeatability.',
    },
    image: '/images/services/overhaul-hpdc.jpg',
    gallery: [
      '/images/services/overhaul-hpdc.jpg',
      '/images/services/overhaul-lpdc.jpg',
      '/images/services/overhaul-lpdc-2.jpg',
    ],
    highlightMetric: '125 TON – 800 TON',
    brands: ['TOSHIBA', 'UBE', 'TOYO', 'JITAI', 'NANIWA', 'Custom / Multi-Brand'],
    scope: {
      id: [
        'Overhaul menyeluruh unit clamping, toggle, tie bar, dan sistem injeksi',
        'Overhaul mesin LPDC (Low Pressure Die Casting) termasuk mekanikal & panel kontrol',
        'Pengecekan kesejajaran platen, penggantian seal hidrolik & uji performa beban',
        'Pengerjaan di lokasi pabrik maupun di workshop PT. Pilar Logam Perkasa',
      ],
      en: [
        'Complete overhaul of clamping, toggle mechanism, tie bars, and injection units',
        'LPDC (Low Pressure Die Casting) mechanical and electrical panel refurbishment',
        'Platen parallelism inspection, hydraulic re-sealing, and production test runs',
        'On-site plant execution or full workshop refurbishment at PT. Pilar Logam Perkasa',
      ],
    },
  },
  {
    id: 'automation-retrofit',
    category: 'automation',
    brand: 'PLP AUTOMATION',
    code: 'SVC-AUT',
    featured: true,
    name: {
      id: 'Industrial Automation, PLC/DCS & Retrofit Control Panel',
      en: 'Industrial Automation, PLC/DCS & Control Panel Retrofit',
    },
    shortDesc: {
      id: 'Pemrograman & integrasi PLC/DCS ke mesin casting/press serta peremajaan (retrofit) Main Control Panel lama ke sistem modern.',
      en: 'PLC & DCS programming, integration with casting and press machinery, and complete Main Control Panel retrofits.',
    },
    fullDesc: {
      id: 'Mengatasi kendala panel kontrol usang, wiring rawan gangguan, atau spare part kontrol diskontinyu melalui perancangan ulang panel rapi sesuai standar industri dan migrasi program PLC/HMI.',
      en: 'Eliminate downtime caused by obsolete control panels and aging wiring through clean industrial panel fabrication, HMI upgrades, and multi-platform PLC/DCS programming.',
    },
    image: '/images/services/retrofit-panel.jpg',
    gallery: ['/images/services/retrofit-panel.jpg', '/images/services/lpdc-panel.jpg'],
    highlightMetric: '7+ PLC Platforms',
    brands: ['Mitsubishi', 'Omron', 'Toshiba', 'Siemens', 'LS', 'Patek', 'Fuji'],
    scope: {
      id: [
        'Pembuatan & modifikasi program PLC dan DCS multi-merek',
        'Retrofit Main Control Panel (rewiring rapi, komponen baru, panel HMI modern)',
        'Integrasi PLC & DCS dengan mesin die-casting dan mesin press',
        'Troubleshooting kelistrikan kontrol & dokumentasi wiring diagram',
      ],
      en: [
        'Multi-brand PLC & DCS software engineering and migration',
        'Full Main Control Panel retrofit (structured rewiring, modern switchgear & HMI)',
        'PLC & DCS integration with die-casting machines and hydraulic/mechanical presses',
        'Electrical control troubleshooting and updated schematic documentation',
      ],
    },
  },
  {
    id: 'robotics-servo-service',
    category: 'robotics',
    brand: 'PLP AUTOMATION',
    code: 'SVC-ROB',
    featured: false,
    name: {
      id: 'Robot Teaching, Service Servo & Inverter Drive',
      en: 'Industrial Robotics, Servo & Inverter Drive Servicing',
    },
    shortDesc: {
      id: 'Layanan robot teaching & maintenance (Yaskawa, Fanuc, ABB, KUKA) serta perbaikan Servo dan Inverter AC/DC Drive.',
      en: 'Industrial robot teaching & maintenance (Yaskawa, Fanuc, ABB, KUKA) plus Servo and AC/DC Inverter Drive servicing.',
    },
    fullDesc: {
      id: 'Menjaga sinkronisasi sel otomasi produksi Anda tetap presisi melalui jasa teaching jalur robot, kalibrasi, serta perbaikan unit penggerak servo dan inverter berbagai merek industri.',
      en: 'Keep automated production cells synchronized with precision robot path teaching, preventive servicing, and diagnostic repair of industrial servo amplifiers and AC/DC drives.',
    },
    image: '/images/services/lpdc-panel.jpg',
    gallery: ['/images/services/lpdc-panel.jpg', '/images/services/retrofit-panel.jpg'],
    highlightMetric: 'Robot & Motion Control',
    brands: ['Yaskawa', 'Fanuc', 'ABB', 'KUKA', 'Omron', 'Mitsubishi', 'Panasonic', 'Schneider'],
    scope: {
      id: [
        'Robot teaching, optimasi cycle time, dan perawatan berkala (Yaskawa, Fanuc, ABB, KUKA)',
        'Service dan diagnosa Servo Drive & Motor (Omron, Mitsubishi, Panasonic, Schneider)',
        'Perbaikan dan penggantian Inverter AC & DC Drive industri',
        'Integrasi sinyal I/O robot dengan mesin die-casting dan peripheral',
      ],
      en: [
        'Robot teaching, cycle-time optimization, and servicing (Yaskawa, Fanuc, ABB, KUKA)',
        'Servo drive & motor diagnostics and repair (Omron, Mitsubishi, Panasonic, Schneider)',
        'Industrial AC & DC Drive / Inverter repair and commissioning',
        'Robot I/O interlocking with die-casting machines and peripheral equipment',
      ],
    },
  },
  {
    id: 'platen-repair-machining',
    category: 'machining',
    brand: 'PLP PRECISION',
    code: 'SVC-MCH',
    featured: false,
    name: {
      id: 'Repair Platen & Custom Heavy Machining',
      en: 'Platen Repair & Custom Heavy Machining',
    },
    shortDesc: {
      id: 'Perbaikan platen die-casting, line boring dudukan tie bar, serta jasa pemesinan berat komponen industri di workshop in-house.',
      en: 'Die-casting platen repair, tie-bar bore line boring, and custom heavy industrial machining at our in-house workshop.',
    },
    fullDesc: {
      id: 'Didukung fasilitas lengkap Mesin Bubut, Milling, Planer, Grinding, dan Line Boring, kami mengerjakan perbaikan kerataan platen, re-boring rumah bushing, serta pembuatan komponen custom sesuai sampel maupun gambar teknik.',
      en: 'Backed by our in-house Lathe, Milling, Planer, Grinding, and Line-Boring machines, we restore platen flatness, re-bore worn tie-bar housings, and machine custom industrial parts to drawing or sample.',
    },
    image: '/images/workshop/lineboring.jpg',
    gallery: [
      '/images/workshop/lineboring.jpg',
      '/images/workshop/planer.jpg',
      '/images/products/spareparts-toggle.jpg',
    ],
    highlightMetric: '5 Heavy Machine Lines',
    brands: ['In-House Lathe', 'Milling', 'Planer', 'Grinding', 'Line Boring'],
    scope: {
      id: [
        'Repair platen mesin die-casting & pemasangan Additional Platen',
        'Line boring lubang tie bar & rumah bushing platen',
        'Bubut, milling, planer, dan surface grinding komponen industri berat',
        'Reverse engineering komponen berdasarkan sampel rusak maupun gambar kerja',
      ],
      en: [
        'Die-casting platen resurfacing, repair, and Additional Platen installation',
        'Precision line boring for tie-bar holes and toggle bushing housings',
        'Heavy turning, milling, planing, and precision grinding for industrial components',
        'Reverse-engineering replacement parts from worn samples or technical drawings',
      ],
    },
  },
];
