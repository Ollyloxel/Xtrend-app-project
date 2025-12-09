export interface Index {
  id: string;
  name: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
  color: string;
}

export interface Favorite {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  badge?: string;
  icon: string;
  chartData: number[];
}

export interface Currency {
  code: string;
  type: string;
  symbol: string;
}
