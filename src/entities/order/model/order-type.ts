export type TOrderLineItem = {
  sku: string;
  title: string;
  qty: number;
  price: number;
};

export type TOrderRecord = {
  id: string;
  lotNumber?: string;
  date: string;
  displayDate: string;
  status: string;
  trackingNumber: string;
  total: number;
  items: TOrderLineItem[];
};
