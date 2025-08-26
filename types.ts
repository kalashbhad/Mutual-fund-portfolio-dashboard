export interface Fund {
  name: string;
  invested: number;
  current: number;
  pnlAbsolute: number;
  pnlPercentage: number;
}

export interface Projection {
  year1: number;
  year2: number;
  year3: number;
}
