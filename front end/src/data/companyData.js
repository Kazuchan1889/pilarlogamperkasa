export const companyInfo = {
  name: 'PT. Pilar Logam Perkasa',
  shortName: 'PLP',
  subBrand: 'PLP THERMIQ',
  established: 2001,
  address:
    'Jl. Kav. DPR Blk. A, Jl. KH. Hasyim Ashari No. 161, RT.001/RW.003, Kenanga, Kec. Cipondoh, Kota Tangerang, Banten 15146',
  city: 'Tangerang, Banten, Indonesia',
  officePhones: ['(021) 5541913', '(021) 554 1903'],
  fax: '(021) 5541868',
  email: 'pilarlogam@yahoo.co.id',
  hotlines: [
    { label: 'Sales Hotline 1', display: '+62 822 1700 0170', wa: '6282217000170' },
    { label: 'Sales Hotline 2', display: '+62 821 2545 2895', wa: '6282125452895' },
  ],
  mapsQuery:
    'Jl.+Kav.+DPR+Blk.+A+No.+161+Kenanga+Cipondoh+Kota+Tangerang+Banten+15146',
};

export const operationalStrengths = [
  {
    code: '01',
    title: {
      id: 'Spesialis Die-Casting 125–800 Ton',
      en: '125–800 Ton Die-Casting Specialists',
    },
    description: {
      id: 'Berpengalaman sejak 2001 menangani overhaul mesin HPDC & LPDC berbagai merek seperti Toshiba, UBE, Toyo, Jitai, dan Naniwa.',
      en: 'Proven track record overhauling HPDC & LPDC machines across major brands including Toshiba, UBE, Toyo, Jitai, and Naniwa since 2001.',
    },
  },
  {
    code: '02',
    title: {
      id: 'Fasilitas Workshop In-House',
      en: 'In-House Heavy Machining Workshop',
    },
    description: {
      id: 'Memiliki mesin bubut besar, milling, planer, grinding, dan line boring sendiri sehingga kualitas pengerjaan dan waktu selesai lebih terjaga.',
      en: 'Equipped with dedicated heavy lathe, milling, planer, grinding, and line-boring machinery for strict tolerance control and reliable turnaround.',
    },
  },
  {
    code: '03',
    title: {
      id: 'Mekanikal, Automation & Robotika',
      en: 'Mechanical, Automation & Robotics Integration',
    },
    description: {
      id: 'Ditangani satu tim dari perbaikan mekanikal, retrofit control panel PLC/DCS, service servo/inverter, hingga robot teaching.',
      en: 'End-to-end engineering from mechanical refurbishment and PLC/DCS control panel retrofits to servo/inverter repair and industrial robot teaching.',
    },
  },
  {
    code: '04',
    title: {
      id: 'Divisi Thermal PLP THERMIQ',
      en: 'Energy-Efficient Thermal Solutions (PLP THERMIQ)',
    },
    description: {
      id: 'Menyediakan Aluminum Holding Furnace seri TXL (Horizontal Immersion Heater), Industrial Heater, serta Thermocouple & RTD hingga 2320°C.',
      en: 'Delivering TXL Series Aluminum Holding Furnaces with Horizontal Immersion Heating plus industrial heaters and temperature sensors up to 2320°C.',
    },
  },
];

export const workshopFacilities = [
  {
    id: 'lathe',
    number: '01',
    name: { id: 'Mesin Bubut', en: 'Heavy-Duty Lathe Machine' },
    desc: {
      id: 'Digunakan untuk pembuatan dan perbaikan poros panjang seperti Tie Bar, As Ejector, dan As Injection Rod.',
      en: 'Precision turning for long shafts including Tie Bars, Ejector Rods, and Injection Rods with tight concentricity.',
    },
    image: '/images/workshop/lathe.jpg',
  },
  {
    id: 'milling',
    number: '02',
    name: { id: 'Mesin Milling', en: 'Milling Machines' },
    desc: {
      id: 'Pengerjaan alur, dudukan baut, dan kontur presisi untuk berbagai spare part mekanikal mesin die-casting.',
      en: 'Slotting, mounting pocket fabrication, and precision contouring for mechanical assemblies and die-casting fixtures.',
    },
    image: '/images/workshop/milling.jpg',
  },
  {
    id: 'planer',
    number: '03',
    name: { id: 'Mesin Planer', en: 'Heavy Planer Machine' },
    desc: {
      id: 'Digunakan untuk meratakan bidang berukuran besar seperti platen mesin die-casting dan Additional Platen.',
      en: 'Large-format surface planing and squaring for die-casting machine platens and Additional Platens.',
    },
    image: '/images/workshop/planer.jpg',
  },
  {
    id: 'grinding',
    number: '04',
    name: { id: 'Mesin Grinding', en: 'Surface & Precision Grinding' },
    desc: {
      id: 'Finishing permukaan halus dan presisi dimensi akhir untuk bushing, toggle pin, serta permukaan platen.',
      en: 'Fine surface finishing and tight final tolerance grinding for bushings, toggle pins, and platen contact faces.',
    },
    image: '/images/workshop/grinding.jpg',
  },
  {
    id: 'lineboring',
    number: '05',
    name: { id: 'Mesin Line Boring (Lemborring)', en: 'Horizontal Line-Boring Machine' },
    desc: {
      id: 'Pengerjaan boring ulang dan penyetelan kelurusan lubang tie bar serta dudukan bushing pada platen mesin.',
      en: 'Precision re-boring and axial alignment for tie-bar bores and bushing housings on heavy machine frames.',
    },
    image: '/images/workshop/lineboring.jpg',
  },
];

export const clientSectors = [
  {
    id: 'automotive',
    name: {
      id: 'Otomotif & Die-Casting',
      en: 'Automotive & Die-Casting',
    },
    clients: [
      'PT. Astra Honda Motor',
      'PT. Astra Otoparts Tbk. Divisi Nusa Metal',
      'PT. Chemco Harapan Nusantara',
      'PT. Nusa Keihin Indonesia',
      'PT. Progress Diecast',
      'PT. Auto Cipta Casting',
      'PT. Sinar Alum Sarana',
      'PT. Cabinindo Putra',
      'PT. DMI-Indonesia',
      'PT. Ihara Manufacturing Indonesia',
      'PT. Manabu Indonesia',
      'PT. Bakrie Autoparts',
      'PT. Saitama Stamping Indonesia',
    ],
  },
  {
    id: 'pulp-packaging',
    name: {
      id: 'Pulp, Paper & Packaging',
      en: 'Pulp, Paper & Packaging',
    },
    clients: [
      'PT. Indah Kiat Pulp & Paper Tbk.',
      'PT. Pindo Deli Pulp & Paper Mills',
      'PT. OKI Pulp Paper Mills',
      'PT. Pabrik Kertas Tjiwi Kimia Tbk.',
      'PT. Voith Paper',
      'PT. The Univenus',
      'PT. Kemasan Indah Sejahtera',
      'PT. Rapipack Asritama',
      'PT. Bahana Buanabox',
      'PT. Tristar Makmur Kartonindo',
      'PT. Asada Mitra Packindo',
      'PT. United Can Co.',
      'PT. Surya Rengo Containers',
    ],
  },
  {
    id: 'steel-cable',
    name: {
      id: 'Baja, Pipa & Kabel',
      en: 'Steel, Pipe & Cable',
    },
    clients: [
      'PT. Bakrie Pipe Industries',
      'PT. Bumi Kaya Steel',
      'PT. Sucaco Tbk.',
      'PT. Kabelido',
    ],
  },
  {
    id: 'general-industry',
    name: {
      id: 'Manufaktur & Industri Umum',
      en: 'General Manufacturing & Consumer Industry',
    },
    clients: [
      'PT. Dian Swastatika Sentosa',
      'PT. ABC President Enterprises Indonesia',
      'PT. Malindo Feedmill Tbk.',
      'PT. Kati Kartika Murni',
      'PT. Abacus Kencana Industries',
      'PT. Evanindo Mega Persada',
      'PT. Flynindo Mega Persada',
      'PT. Intan Ustrix',
      'PT. Mulia Prima',
      'PT. Intercallin',
    ],
  },
];

export const featuredClients = [
  'PT. Astra Honda Motor',
  'PT. Astra Otoparts Tbk.',
  'PT. Chemco Harapan Nusantara',
  'PT. Nusa Keihin Indonesia',
  'PT. Indah Kiat Pulp & Paper Tbk.',
  'PT. Pindo Deli Pulp & Paper Mills',
  'PT. Bakrie Autoparts',
  'PT. Bakrie Pipe Industries',
  'PT. Pabrik Kertas Tjiwi Kimia Tbk.',
  'PT. Sucaco Tbk.',
  'PT. Voith Paper',
  'PT. Progress Diecast',
];
