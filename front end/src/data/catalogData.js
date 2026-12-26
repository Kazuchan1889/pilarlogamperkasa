// Structured catalog split cleanly into:
// 1. finishedProducts (Barang Jadi: Furnace TXL, Industrial Heaters, Thermocouples/RTD, Precision Spare Parts)
// 2. engineeringServices (Jasa Teknik: Die-Casting Overhaul, Automation & Retrofit, Robotics & Servo, Repair Platen & Machining)

export const productCategories = [
  { id: 'all', label: { id: 'Semua Produk', en: 'All Finished Products' } },
  { id: 'furnace', label: { id: 'Aluminum Holding Furnace', en: 'Aluminum Holding Furnace' } },
  { id: 'heaters', label: { id: 'Industrial Heaters', en: 'Industrial Heaters' } },
  { id: 'sensors', label: { id: 'Thermocouple & RTD', en: 'Thermocouple & RTD' } },
  { id: 'spareparts', label: { id: 'Spare Part & Additional Platen', en: 'Spare Parts & Additional Platen' } },
];

export const serviceCategories = [
  { id: 'all', label: { id: 'Semua Jasa Teknik', en: 'All Engineering Services' } },
  { id: 'overhaul', label: { id: 'Overhaul Die-Casting', en: 'Die-Casting Overhaul' } },
  { id: 'automation', label: { id: 'Automation & Retrofit Panel', en: 'Automation & Panel Retrofit' } },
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
    factor: { id: 'Transfer Panas', en: 'Heat Transfer' },
    radiant: { id: 'Panas radiasi dari bagian atas', en: 'Radiant heat from above' },
    immersion: { id: 'Panas langsung di dalam lelehan aluminium', en: 'Direct transfer within molten metal' },
  },
  {
    factor: { id: 'Konsumsi Energi', en: 'Energy Use' },
    radiant: { id: 'Sebagian panas terserap ruang dan atap furnace', en: 'Heat absorbed by furnace space / roof' },
    immersion: { id: 'Heat loss lebih rendah; konsumsi kWh lebih hemat', en: 'Less indirect loss; lower holding kWh potential' },
  },
  {
    factor: { id: 'Kestabilan Suhu', en: 'Temperature' },
    radiant: { id: 'Suhu atas dan bawah bath bisa berbeda', en: 'May develop upper-to-lower bath gradients' },
    immersion: { id: 'Suhu lelehan lebih merata di seluruh bath', en: 'Can support more uniform bath temperature' },
  },
  {
    factor: { id: 'Dross / Oksidasi', en: 'Dross / Oxidation' },
    radiant: { id: 'Pemanasan di permukaan dapat menambah oksidasi', en: 'Surface heating may increase oxidation potential' },
    immersion: { id: 'Mengurangi pemanasan permukaan berlebih dan dross', en: 'May reduce excessive surface heating / dross' },
  },
  {
    factor: { id: 'Recovery Suhu', en: 'Recovery' },
    radiant: { id: 'Recovery cenderung lebih lambat', en: 'May take longer, depending on furnace' },
    immersion: { id: 'Recovery lebih cepat setelah transfer logam cair', en: 'Responsive recovery after metal transfer' },
  },
  {
    factor: { id: 'Maintenance', en: 'Maintenance' },
    radiant: { id: 'Heater bagian atas umumnya mudah diakses', en: 'Top-mounted heater generally accessible' },
    immersion: { id: 'Immersion heater perlu jadwal inspeksi berkala', en: 'Immersed heater needs planned inspection' },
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
      id: 'Electric Aluminum Holding Furnace hemat energi dengan Horizontal Immersion Heater, dinding insulasi berlapis, dan kontrol PLC/PID.',
      en: 'Energy-saving electric aluminum holding furnace using horizontal immersion heating technology, layered insulation, and PLC/PID regulation.',
    },
    fullDesc: {
      id: 'PLP THERMIQ TXL Series memadukan pemanasan langsung (Direct Heating) di dalam lelehan aluminium dengan lapisan Outer Steel Casing, Microporous Insulation, dan Non-Wetting Board. Hasilnya heat loss lebih rendah dan suhu bodi luar terjaga di kisaran ~60°C.',
      en: 'The PLP THERMIQ design combines direct heat transfer inside molten aluminum with multi-layer furnace insulation (Outer Steel Casing, Microporous Insulation, and Non-Wetting Board) to reduce ambient heat loss and maintain approx. ~60°C external casing temperature.',
    },
    image: '/images/products/txl-furnace.png',
    secondaryImage: '/images/products/txl-comparison.png',
    highlightMetric: '700 – 2,000 kg',
    specs: [
      { label: { id: 'Konfigurasi Heater', en: 'Heater Configuration' }, value: 'Horizontal Immersion Heater' },
      { label: { id: 'Kapasitas', en: 'Holding Capacity' }, value: '700 / 1,100 / 1,500 / 2,000 kg' },
      { label: { id: 'Daya Unit', en: 'Unit Power' }, value: '11 kW – 36 kW (1–2 Heaters)' },
      { label: { id: 'Kontrol Suhu', en: 'Process Control' }, value: 'PLC / PID Regulation' },
      { label: { id: 'Suhu Bodi Luar', en: 'External Body Temp.' }, value: '~60°C (target/typical under defined operation)' },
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
      id: 'Elemen heater tipe tubular, finned tubular, flat, dan coil untuk oven industri, tangki immersion, hot runner, hingga mesin press.',
      en: 'Metal-sheathed tubular, finned, flat, and high-density coil heating elements for industrial ovens, immersion tanks, hot runners, and presses.',
    },
    fullDesc: {
      id: 'Metallic Heating Elements menggunakan sheath Stainless Steel atau Incoloy yang kuat untuk kebutuhan oven, tangki, dan mesin press. Tersedia juga Coil & Micro-Tubular Heater hingga 750°C untuk area sempit (dengan opsi built-in Thermocouple) serta Coil Ceramic hingga 1200°C.',
      en: 'Metallic elements use rugged metal-sheathed resistance wires for conductive, convective, or radiant heating. Coil and micro-tubular variants provide low-profile high-density heating up to 750°C for tight spaces, while ceramic-sheathed coil heaters reach up to 1200°C.',
    },
    image: '/images/products/heater-metallic-coil.png',
    highlightMetric: 'Up to 1200°C',
    specs: [
      { label: { id: 'Tipe Metallic', en: 'Metallic Types' }, value: 'Tubular, Finned Tubular, Flat, Wire' },
      { label: { id: 'Sheath Metallic', en: 'Metallic Sheath' }, value: 'Stainless Steel, Incoloy (Ø 10, 12, 14 mm, custom)' },
      { label: { id: 'Profil Coil', en: 'Coil Cross-Section' }, value: 'Round (e.g. 3 mm), Square (3×3 mm), Rectangular' },
      { label: { id: 'Material Coil', en: 'Coil Sheath Material' }, value: 'High-temp Steatite / Alumina Ceramic' },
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
      id: 'Heater berdaya besar dengan rangkaian elemen logam dan insulator keramik untuk furnace industri, oven besar, dan fasilitas heat treatment.',
      en: 'High-power heavy-gauge metallic bundle heating systems suspended by ceramic insulators for large industrial furnaces and heat-treatment.',
    },
    fullDesc: {
      id: 'Dirancang khusus untuk furnace dan oven industri berkapasitas besar. Konstruksinya kuat, hemat energi, serta praktis dipasang maupun dirawat melalui dinding atau atap furnace.',
      en: 'Engineered for large-scale industrial furnaces, ovens, and heavy tank heating, delivering high free-radiating heat output with rugged efficiency and accessible roof or wall installation.',
    },
    image: '/images/products/heater-bundle-rod.png',
    highlightMetric: 'Up to 1200°C',
    specs: [
      { label: { id: 'Diameter Kawat', en: 'Element Diameter' }, value: '3 mm to 10 mm wire standard' },
      { label: { id: 'Material Elemen', en: 'Element Material' }, value: 'High-grade NiCr or FeCrAl Alloys' },
      { label: { id: 'Suhu Maksimum', en: 'Max Temperature' }, value: 'Up to 1200°C' },
      { label: { id: 'Tipe Mounting', en: 'Mounting Style' }, value: 'Vertical or Horizontal, Flanged or Plug Mount' },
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
      id: 'Heater tipe ribbon untuk ducting udara panas, load bank, dan oven konveksi besar yang membutuhkan pelepasan panas cepat dan merata.',
      en: 'Continuous ribbon-type resistance wire wound on edge for forced-air duct heating, load banks, and large convection ovens.',
    },
    fullDesc: {
      id: 'Lilitan ribbon pada posisi edge memaksimalkan bidang kontak dengan aliran udara tanpa menghambat airflow, cocok untuk sistem forced-air duct heating dan oven konveksi skala industri.',
      en: 'Edge-wound ribbon geometry maximizes surface area exposed to airflow with minimal pressure drop, delivering rapid, uniform heat transfer for industrial air streams.',
    },
    image: '/images/products/heater-edge-wound.png',
    highlightMetric: 'Up to 950°C',
    specs: [
      { label: { id: 'Material Ribbon', en: 'Ribbon Material' }, value: 'NiCr 80/20, FeCrAl' },
      { label: { id: 'Material Frame', en: 'Frame Material' }, value: 'Heavy-duty Stainless Steel, Aluminized Steel, Ceramic' },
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
      id: 'Elemen heater Silicon Carbide untuk suhu furnace tinggi hingga 1600°C di industri metalurgi, kaca, keramik, dan heat treatment.',
      en: 'High-density silicon carbide heating elements built for continuous extreme furnace operation up to 1600°C in metallurgy, glass, and ceramics.',
    },
    fullDesc: {
      id: 'SiC Heater memiliki daya tahan tinggi terhadap oksidasi dan thermal shock dengan waktu pemanasan cepat. Tersedia dalam bentuk single rod, U-type, W-type, tubular, maupun threaded sesuai desain furnace.',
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
      id: 'Cartridge Heater tahan getaran untuk mold, dies, dan hot plate, serta Band Heater untuk barrel extruder dan pipa silindris.',
      en: 'High-density swaged cartridge heaters for molds and platens, plus clamp-on band heaters for extruders, pipes, and barrels.',
    },
    fullDesc: {
      id: 'Cartridge Heater menggunakan insulasi MgO padat agar tahan terhadap getaran mesin, sedangkan Band Heater tersedia dalam pilihan Mica, Ceramic Knuckle, Mineral Insulated, dan Aluminum dengan ukuran custom.',
      en: 'Compacted MgO cartridge heaters withstand continuous industrial vibration, complemented by customizable mica, ceramic knuckle, MI, and aluminum band heaters.',
    },
    image: '/images/products/heater-band-cartridge.png',
    highlightMetric: 'Up to 760°C',
    specs: [
      { label: { id: 'Diameter Cartridge', en: 'Cartridge Diameter' }, value: '1/8", 1/4", 3/8", 1/2", 5/8", 3/4", Metric' },
      { label: { id: 'Sheath Cartridge', en: 'Cartridge Sheath' }, value: 'SS 304, 316, Incoloy 800, Incoloy 840' },
      { label: { id: 'Suhu Maks. Cartridge', en: 'Cartridge Max Temp.' }, value: 'Up to 760°C (1400°F)' },
      { label: { id: 'Konstruksi Band', en: 'Band Construction' }, value: 'Mica, Ceramic Knuckle, Mineral Insulated, Aluminum' },
      { label: { id: 'Tipe Clamp Band', en: 'Clamping Style' }, value: 'Barrel Nut, Built-in Strap, Spring-Loaded, Wedge' },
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
      id: 'Heater keramik modular untuk radiant tube dan immersion well yang mudah diganti tanpa perlu menguras tangki.',
      en: 'Modular open-coil ceramic bobbin heaters for radiant tubes and immersion wells, enabling easy replacement without draining tanks.',
    },
    fullDesc: {
      id: 'Menggunakan kawat NiCr 80/20 atau Kanthal pada blok keramik Steatite/Alumina tahan panas. Praktis untuk pemanasan cairan, oli berat, gas, maupun udara dengan perawatan penggantian elemen yang cepat.',
      en: 'Heavy-duty NiCr 80/20 or Kanthal wire threaded through interlocking steatite/alumina insulators for heating liquids, heavy oils, gases, and air with zero tank-drainage maintenance.',
    },
    image: '/images/products/heater-ceramic-bobbin.png',
    highlightMetric: 'Ø 30–100+ mm',
    specs: [
      { label: { id: 'Diameter', en: 'Dimensions' }, value: 'Custom engineered from 30 mm to 100 mm+ diameter' },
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
      id: 'Unit pemanas udara tipe Circulation, Duct, dan Space Heater untuk proses drying, curing, dan pemanasan gas proses hingga >1000 kW.',
      en: 'Integrated heavy-duty circulation, duct, and space air heating systems for industrial drying, curing, and process gas streams up to 1000kW+.',
    },
    fullDesc: {
      id: 'Unit heavy-duty dengan elemen tubular atau finned di dalam housing baja terinsulasi. Mudah diintegrasikan ke sistem blower, ducting, maupun jalur ventilasi proses di pabrik.',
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
      id: 'Mineral Insulated (MI) Thermocouple dengan metallic sheath yang fleksibel, respon suhu cepat, serta tahan tekanan dan getaran tinggi.',
      en: 'Mineral-insulated (MI) metal-sheathed thermocouples combining flexibility, rapid thermal response, and high vibration/pressure durability.',
    },
    fullDesc: {
      id: 'Kawat Thermocouple dibungkus metallic sheath dan insulasi bubuk MgO padat untuk pengukuran suhu yang akurat dan awet pada lingkungan kerja bertekanan maupun bergetar tinggi.',
      en: 'Thermocouple conductors encased in protective metallic sheathing with compacted mineral oxide insulation for demanding high-pressure and high-vibration industrial environments.',
    },
    image: '/images/products/tc-sheath.png',
    highlightMetric: 'Type T, J, E, K, N',
    specs: [
      { label: { id: 'Tipe', en: 'Calibration Type' }, value: 'T, J, E, K, N' },
      { label: { id: 'Diameter Sheath', en: 'Sheath Diameter' }, value: '0.25, 0.5, 1.0, 1.5, 3.0, 4.5, 6.0, 8.0 mm (custom)' },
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
      id: 'Thermocouple suhu tinggi kelas Base Metal, Noble Metal (Platinum-Rhodium), hingga Refractory (Tungsten-Rhenium) sampai 2320°C.',
      en: 'Extreme-temperature Base Metal, Noble Metal (Pt-Rh), and Refractory (W-Re) thermocouples rated up to 2320°C.',
    },
    fullDesc: {
      id: 'Dirancang untuk pengukuran suhu stabil pada furnace industri dan heat treatment. Tersedia Base Metal untuk pemakaian standar, Noble Metal untuk akurasi tinggi, hingga Refractory untuk suhu ultra-tinggi pada atmosfer vakum atau inert.',
      en: 'Engineered for continuous thermal stress in heavy manufacturing and metallurgy — spanning cost-effective Base Metal, high-stability Platinum-Rhodium Noble Metal, and ultra-high-temperature Refractory thermocouples.',
    },
    image: '/images/products/tc-high-temp.png',
    highlightMetric: 'Up to 2320°C',
    specs: [
      { label: { id: 'Base Metal', en: 'Base Metal' }, value: 'Type T, J, E, K, N (up to 1300°C)' },
      { label: { id: 'Noble Metal', en: 'Noble Metal' }, value: 'Type S, R, B — Platinum-Rhodium (up to 1700°C)' },
      { label: { id: 'Refractory Metal', en: 'Refractory Metal' }, value: 'Type C — Tungsten-Rhenium (up to 2320°C)' },
      { label: { id: 'Aplikasi', en: 'Primary Applications' }, value: 'Industrial furnaces, heat treating, vacuum/inert ultra-high temp' },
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
      id: 'Sensor suhu RTD PT100–PT1000 dengan akurasi stabil jangka panjang, tersedia tipe Connection Head dan Extension Cable.',
      en: 'Platinum/nickel resistance temperature detectors (PT100–PT1000) offering high stability with connection head or extension cable assemblies.',
    },
    fullDesc: {
      id: 'Menggunakan elemen platinum/nikel di dalam metallic sheath berisi MgO padat sehingga tahan getaran dan memberikan pembacaan suhu yang konsisten untuk kontrol proses industri.',
      en: 'Magnesium-oxide compacted metallic sheath construction delivers high thermal conductivity, vibration resistance, and dependable long-term measurement accuracy.',
    },
    image: '/images/products/rtd-sensor.png',
    highlightMetric: 'PT100 – PT1000',
    specs: [
      { label: { id: 'Tipe', en: 'Element Type' }, value: 'PT100, PT200, PT500, PT1000' },
      { label: { id: 'Diameter Sheath', en: 'Sheath Diameter' }, value: '2.0, 3.0, 4.0, 4.7, 5.0, 6.0, 8.0, 10.0 mm (custom)' },
      { label: { id: 'Material Sheath', en: 'Sheath Material' }, value: 'SS304, SS316, SS310, Inconel 600, Hastelloy C-276, etc.' },
      { label: { id: 'Konfigurasi', en: 'Configuration' }, value: 'Simplex, Duplex, Triplex on request' },
      { label: { id: 'Pilihan Terminasi', en: 'Termination Variants' }, value: 'Connection Head / Extension Cable' },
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
      id: 'Platen tambahan yang dapat dilepas-pasang pada platen asli mesin die-casting untuk menjaga platen utama tetap awet dan menghemat biaya repair.',
      en: 'Removable protective sub-platen engineered to preserve original die-casting machine platens and lower long-term repair costs.',
    },
    fullDesc: {
      id: 'Additional Platen dipasang di atas platen asli mesin die-casting agar permukaan platen utama terlindungi. Jika terjadi keausan, cukup lepas dan ganti Additional Platen baru tanpa harus membongkar dan me-repair platen asli yang biayanya jauh lebih besar.',
      en: 'Mounted directly onto the original die-casting machine platen, our removable Additional Platen shields the primary platen surface from wear and dramatically reduces maintenance downtime and overhaul costs.',
    },
    image: '/images/products/additional-platen.jpg',
    secondaryImage: '/images/products/additional-platen-installed.jpg',
    highlightMetric: 'Custom 125T – 800T',
    specs: [
      { label: { id: 'Fungsi Utama', en: 'Primary Function' }, value: 'Melindungi platen asli mesin die-casting / Protects original platen' },
      { label: { id: 'Sistem Pasang', en: 'Mounting System' }, value: 'Lepas-pasang presisi (Removable bolt-on)' },
      { label: { id: 'Efisiensi Biaya', en: 'Cost Benefit' }, value: 'Mengurangi biaya & downtime repair platen asli' },
      { label: { id: 'Pengerjaan', en: 'Machining' }, value: 'In-house Planer, Milling & Grinding sesuai dimensi mesin' },
    ],
  },
  {
    id: 'diecasting-spare-parts',
    category: 'spareparts',
    brand: 'PLP PRECISION',
    code: 'PLP-SP',
    featured: false,
    name: {
      id: 'Spare Part Mesin Die-Casting',
      en: 'Precision Die-Casting Spare Parts',
    },
    shortDesc: {
      id: 'Pembuatan Tie Bar, As Ejector, As Injection Rod, Gear Setelan Tie Bar, Bushing Toggle Pin & Tie Bar, serta Arm Toggle Pin.',
      en: 'In-house fabricated mechanical components: Tie Bars, Ejector Rods, Injection Rods, Tie-Bar Adjusting Gears, Toggle Bushings & Arms.',
    },
    fullDesc: {
      id: 'Dikerjakan langsung di workshop PT. Pilar Logam Perkasa sesuai dimensi sampel maupun gambar teknik untuk kebutuhan penggantian spare part berbagai merek mesin die-casting dan mesin industri lainnya.',
      en: 'Manufactured at PT. Pilar Logam Perkasa’s in-house machining facility to strict dimensional tolerances for OEM-grade replacement across major die-casting and industrial machines.',
    },
    image: '/images/products/spareparts-gears.jpg',
    secondaryImage: '/images/products/spareparts-toggle.jpg',
    highlightMetric: 'In-House Machining',
    specs: [
      { label: { id: 'Komponen Poros', en: 'Shaft Components' }, value: 'Tie Bar, As Ejector, As Injection Rod' },
      { label: { id: 'Gear & Nut', en: 'Drive & Gear Parts' }, value: 'Gear Setelan Tie Bar, Coupling & Nut Assemblies' },
      { label: { id: 'Komponen Toggle', en: 'Toggle Assemblies' }, value: 'Bushing Toggle Pin & Tie Bar, Arm Toggle Pin' },
      { label: { id: 'Produksi', en: 'Production QA' }, value: 'In-house Lathe, Milling, Grinding & Line Boring' },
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
      id: 'Perbaikan dan rekondisi menyeluruh mesin die-casting HPDC & LPDC kapasitas 125–800 TON berbagai merek.',
      en: 'Comprehensive mechanical, hydraulic, and electrical reconditioning for High-Pressure & Low-Pressure Die Casting machines (125–800 TON).',
    },
    fullDesc: {
      id: 'Kami menangani pembongkaran, penggantian komponen aus (bushing, toggle pin, tie bar), perataan platen, peremajaan hidrolik, hingga running test mesin HPDC maupun LPDC agar kembali bekerja presisi dan stabil.',
      en: 'Our field and workshop technicians perform full teardown, toggle/tie-bar/bushing refurbishment, platen squaring, hydraulic renewal, and recommissioning for HPDC and LPDC machines to restore factory-grade repeatability.',
    },
    image: '/images/services/overhaul-hpdc.jpg',
    gallery: [
      '/images/services/overhaul-hpdc.jpg',
      '/images/services/overhaul-lpdc.jpg',
      '/images/services/overhaul-lpdc-2.jpg',
    ],
    highlightMetric: '125 TON – 800 TON',
    brands: ['TOSHIBA', 'UBE', 'TOYO', 'JITAI', 'NANIWA', 'Multi-Brand'],
    scope: {
      id: [
        'Overhaul unit clamping, toggle, tie bar, dan sistem injeksi mesin die-casting',
        'Overhaul mesin LPDC (Low Pressure Die Casting) termasuk mekanikal dan panel kontrol',
        'Pengecekan kelurusan platen, penggantian seal hidrolik, dan uji jalan mesin',
        'Dapat dikerjakan di lokasi pabrik maupun di workshop PT. Pilar Logam Perkasa',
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
      id: 'Automation, PLC/DCS & Retrofit Main Control Panel',
      en: 'Industrial Automation, PLC/DCS & Control Panel Retrofit',
    },
    shortDesc: {
      id: 'Pembuatan program PLC & DCS, integrasi dengan mesin casting/press, serta retrofit Main Control Panel lama ke sistem baru.',
      en: 'PLC & DCS programming, integration with casting and press machinery, and complete Main Control Panel retrofits.',
    },
    fullDesc: {
      id: 'Membantu pabrik mengganti panel kontrol lama yang sering bermasalah atau komponennya sudah sulit dicari dengan wiring rapi, komponen baru, dan sistem PLC/HMI yang lebih andal.',
      en: 'Eliminate downtime caused by obsolete control panels and aging wiring through clean industrial panel fabrication, HMI upgrades, and multi-platform PLC/DCS programming.',
    },
    image: '/images/services/retrofit-panel.jpg',
    gallery: ['/images/services/retrofit-panel.jpg', '/images/services/lpdc-panel.jpg'],
    highlightMetric: '7+ PLC Brands',
    brands: ['Mitsubishi', 'Omron', 'Toshiba', 'Siemens', 'LS', 'Patek', 'Fuji'],
    scope: {
      id: [
        'Pembuatan dan modifikasi program PLC & DCS berbagai merek',
        'Retrofit Main Control Panel (rewiring rapi, komponen baru, dan upgrade HMI)',
        'Integrasi PLC & DCS dengan mesin die-casting dan mesin press',
        'Troubleshooting kontrol kelistrikan dan perapian dokumentasi wiring',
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
      id: 'Layanan robot teaching & service (Yaskawa, Fanuc, ABB, KUKA) serta service Servo dan Inverter AC/DC Drive.',
      en: 'Industrial robot teaching & maintenance (Yaskawa, Fanuc, ABB, KUKA) plus Servo and AC/DC Inverter Drive servicing.',
    },
    fullDesc: {
      id: 'Menangani setting jalur robot (teaching), perawatan rutin, serta perbaikan unit Servo dan Inverter AC/DC Drive berbagai merek agar lini produksi otomatis berjalan lancar.',
      en: 'Keep automated production cells synchronized with precision robot path teaching, preventive servicing, and diagnostic repair of industrial servo amplifiers and AC/DC drives.',
    },
    image: '/images/services/lpdc-panel.jpg',
    gallery: ['/images/services/lpdc-panel.jpg', '/images/services/retrofit-panel.jpg'],
    highlightMetric: 'Robot & Motion Control',
    brands: ['Yaskawa', 'Fanuc', 'ABB', 'KUKA', 'Omron', 'Mitsubishi', 'Panasonic', 'Schneider'],
    scope: {
      id: [
        'Robot teaching, penyesuaian cycle time, dan service (Yaskawa, Fanuc, ABB, KUKA)',
        'Service dan diagnosa Servo Drive & Motor (Omron, Mitsubishi, Panasonic, Schneider)',
        'Perbaikan Inverter AC & DC Drive untuk mesin industri',
        'Integrasi sinyal I/O robot dengan mesin die-casting dan alat bantu produksi',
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
      id: 'Repair Platen & Jasa Machining Industri',
      en: 'Platen Repair & Custom Heavy Machining',
    },
    shortDesc: {
      id: 'Perbaikan platen die-casting, line boring lubang tie bar, serta jasa machining komponen berat di workshop in-house.',
      en: 'Die-casting platen repair, tie-bar bore line boring, and custom heavy industrial machining at our in-house workshop.',
    },
    fullDesc: {
      id: 'Didukung mesin Bubut, Milling, Planer, Grinding, dan Line Boring milik sendiri, kami mengerjakan perbaikan platen, boring ulang dudukan bushing, serta pembuatan komponen custom sesuai sampel atau gambar kerja.',
      en: 'Backed by our in-house Lathe, Milling, Planer, Grinding, and Line-Boring machines, we restore platen flatness, re-bore worn tie-bar housings, and machine custom industrial parts to drawing or sample.',
    },
    image: '/images/workshop/lineboring.jpg',
    gallery: [
      '/images/workshop/lineboring.jpg',
      '/images/workshop/planer.jpg',
      '/images/products/spareparts-toggle.jpg',
    ],
    highlightMetric: '5 Mesin In-House',
    brands: ['Bubut', 'Milling', 'Planer', 'Grinding', 'Line Boring'],
    scope: {
      id: [
        'Repair platen mesin die-casting dan pemasangan Additional Platen',
        'Line boring lubang tie bar serta rumah bushing platen',
        'Pengerjaan bubut, milling, planer, dan surface grinding komponen industri berat',
        'Pembuatan komponen custom berdasarkan sampel maupun gambar teknik',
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
