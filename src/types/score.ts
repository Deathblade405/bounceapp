export type t_score = {
  game_id: string;
  player_id: string;
  date: string;
  score_value: number;
  points_value: number;
  player_info: {
    name: string;
    avatar: string;
  };
};
