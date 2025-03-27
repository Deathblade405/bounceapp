export type t_ticket = {
  player_id: string;
  ticket_id: string;
  ticket_type: string;
  valid_till: string;
  registered_at: string;
  rank_price: string;
  final_price: string;
  player_info: {
    name: string;
    avatar: string;
  };
};
