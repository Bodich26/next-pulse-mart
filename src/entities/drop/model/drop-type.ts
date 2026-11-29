export type DropStatus = "SCHEDULED" | "LIVE" | "ENDED";

export interface IDropSpec {
  label: string;
  value: string;
}
export interface IDropGallery {
  label: string;
  image: string;
}

export interface Drop {
  id: string;
  slug: string;
  sku: string;
  lotNumber: string;
  title: string;
  miniDescription: string;
  fullDescription: string;
  status: DropStatus;
  price: number;
  minIncrement: number;
  currency: "USD";
  quantity: number;
  craftsmanship: string;
  startsAtIso: string;
  endsAtIso: string;
  antiSnipeSeconds?: number;
  image: string;
  gallery: IDropGallery[];
  specs: IDropSpec[];
}

export type UpcomingDropCardProps = Pick<
  Drop,
  | "id"
  | "lotNumber"
  | "startsAtIso"
  | "image"
  | "title"
  | "miniDescription"
  | "slug"
  | "status"
>;

export type NextDropCardProps = Pick<
  Drop,
  | "title"
  | "price"
  | "image"
  | "startsAtIso"
  | "endsAtIso"
  | "quantity"
  | "slug"
  | "craftsmanship"
>;

//-------
export interface TimeParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}
