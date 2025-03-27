export type T_machineActions = {
  _id: string;
  machine: T_populatedMachine;
  actionCategory: string;
  unixTimeStamp: number;
  value: string;
  actionName: string;
};

export type T_populatedMachine = {
  _id: string;
  displayName: string;
};
