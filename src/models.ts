export type TournamentData = {
  id: number;
  name: string;
  timeCategory: string;
  currentRound: number;
  numRounds: number;
  startDate: number;
  federation: string;
  players: RegisteredPlayer[];
  gaps: RoundGap[][];
  pairings: RoundPairing[][];  
  standings: PlayerStanding[][];
  username: string;
  updatedAt: number;
  endDate?: number;
  url?: string;
}

export type TournamentSummary = Pick<TournamentData,
  'id' |
  'name' |
  'timeCategory' |
  'currentRound' |
  'numRounds' |
  'startDate' |
  'endDate' |
  'federation' |
  'updatedAt' |
  'username'
>

export type Player = {
  id: number;
  firstName: string;
  lastName: string;
  federation?: string;
  fideId?: string;
  title?: string;
  rating?: number;
  ratingRapid?: number;
  ratingBlitz?: number;
}

export type RegisteredPlayer = {
  id: number;
  playerId: number;
  name: string;
  title: string;
  rating: number;
  status: string;
  federation?: string;
  fideId?: number;
}

export type RoundPairing = {
  boardNumber: number;
  whiteId: number;
  blackId: number;
  result?: string;
}

export type RoundGap = {
  playerId: number;
  score: number;
  isBye: boolean;
}

export type PlayerStanding = {
  playerId: number;
  score: number;
  buchholz: number;
  medianBuchholz: number;
  cutOneBuchholz: number;
  progressive: number;
}
