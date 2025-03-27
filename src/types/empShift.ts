export type T_empShift = {
  _id: string;
  empId: string;
  date: number;
  shiftStartedAt: number;
  shiftEndedAt: number;
  shiftStatus: 'started' | 'ended';
};

export type T_activeShift = {
  shiftId?: string;
  empId: string;
  shiftStartAt?: number;
  shiftEndedAt?: number;
  mode: 'start' | 'stop';
  shift?: T_empShift;
};
