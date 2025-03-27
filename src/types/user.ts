export type t_user = {
  name: string;
  dob: string;
  gamerTag?: string;
  phoneNumber: string;
  av: string;
  created_at?: string;
  player_id?: string;
  avatar: string;
  gamertag?: string;
};

export const initialUser: t_user = {
  av: '',
  dob: '',
  avatar: '',
  name: '',
  phoneNumber: '',
  gamerTag: '',
};
