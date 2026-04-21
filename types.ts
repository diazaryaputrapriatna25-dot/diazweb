
export interface MLAccount {
  id: string;
  title: string;
  rank: string;
  skins: number;
  heroes: number;
  price: number;
  imageUrl: string;
  featured?: boolean;
  description: string;
}

export interface JokiPackage {
  id: string;
  name: string;
  pricePerStar: number;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum PaymentStatus {
  IDLE,
  PROCESSING,
  SUCCESS,
  FAILED
}
