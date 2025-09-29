export interface UserResponse {
  [key: string]: {
    answer: string;
    points: number;
    isCorrect: boolean;
  };
}
