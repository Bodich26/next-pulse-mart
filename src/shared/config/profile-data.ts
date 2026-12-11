export const MOCK_USER = {
  id: "USR-8492-PM",
  name: "Bohdan K.",
  email: "operator@pulsemart.io",
  role: "Verified Operator",
  joinedDate: "2026-09-14",
  displayJoined: "Sep 14, 2026",
  totalSpent: 1478,
  completedOrders: 3,
  completedDrops: 3,
};

export const USER_ORDERS = [
  {
    id: "ORD-PM-9482",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 744,
    items: [
      {
        sku: "PM-KB-001",
        title: "Cyber-Deck 75% Mechanical Keyboard",
        qty: 1,
        price: 249,
      },
      {
        sku: "PM-AU-014",
        title: "Monitor Zero Studio Headphones",
        qty: 1,
        price: 430,
      },
      {
        sku: "PM-KB-019",
        title: "Tungsten Artisan Escape Keycap",
        qty: 1,
        price: 65,
      },
    ],
  },
  {
    id: "ORD-PM-8910",
    date: "2026-10-19",
    displayDate: "Oct 19, 2026",
    status: "Delivered",
    trackingNumber: "TRK-7719044-UA",
    total: 435,
    items: [
      {
        sku: "PM-AU-022",
        title: "Analog Distortion Preamp Pedal",
        qty: 1,
        price: 215,
      },
      {
        sku: "PM-MD-031",
        title: "Industrial Heavyweight Hoodie [480GSM]",
        qty: 1,
        price: 120,
      },
      {
        sku: "PM-MD-044",
        title: "Anthology Vol. II — 180g Double Vinyl",
        qty: 1,
        price: 89,
      },
    ],
  },
];

export const USER_DROPS = [
  {
    id: "ORD-PM-9483",
    lotNumber: "Lot #001",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 6499,
    items: [
      {
        sku: "PM-KB-001",
        title: "Ibanez RGD Prestige — Custom Shop",
        qty: 1,
        price: 6499,
      },
    ],
  },
  {
    id: "ORD-PM-9484",
    lotNumber: "Lot #002",
    date: "2026-11-08",
    displayDate: "Nov 08, 2026",
    status: "Dispatched",
    trackingNumber: "TRK-8841209-UA",
    total: 6499,
    items: [
      {
        sku: "PM-KB-001",
        title: "Ibanez RGD Prestige — Custom Shop",
        qty: 1,
        price: 6499,
      },
    ],
  },
];
