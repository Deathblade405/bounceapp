import {E_PageState} from './state';

export type T_machine = {
  BranchId: string;
  DisplayName: string;
  ID: string;
  Name: string;
  Type: string;
};

export type T_machineState = {state: E_MachineState; machine: T_machine};

export enum E_MachineState {
  start = 'start',
  stop = 'stop',
  loading = 'loading',
}

export type T_machineRequestState = {
  id: string;
  state: E_PageState;
};
