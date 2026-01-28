
export type NewTournament = {
  name: string;
  rounds: number;
  timeCategory: string;
  startDate: number;
  federation?: string;
  url?: string;
}

export type NewPlayer = {
  firstName: string;
  lastName: string;
  federation?: string;
  fideId?: number;
  rating?: number;
  ratingRapid?: number;
  ratingBlitz?: number;
  title?: string;
}

export type NewRegistration = {
  playerId: number,
  status: string,
  rating: number,
  absentResults: string[],
}


