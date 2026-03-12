
export interface TeamStats {
  name: string;
  shots: number;
  shotsOnTarget: number;
  fouls: number;

  yellowCards: number;
  redCards: number;
  players: string[];
}

export interface PredictionProbabilities {
  homeWin: number;
  draw: number;
  awayWin: number;
}

export interface PredictionResult {
  probabilities: PredictionProbabilities;
  tacticalSummary: string;
  keyFactor: string;
}
