export interface Challenge {
  id: number;
  title: string;
  deadline: Date;
  stakeAmount: number; // in USDC
  creator: {
    avatar: string;
    name: string;
  };
  yesBets: number;
  noBets: number;
  totalStaked: number;
}

