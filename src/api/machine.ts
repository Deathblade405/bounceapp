import axios, {AxiosResponse} from 'axios';
import {ENDPOINT, MACHINE_ACTIONS, MACHINE_ACTIONS_CREATE, MACHINES} from './url_config';

export const getMachines = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  branchId: string,
) => {
  try {
    const response = await axios.get(ENDPOINT + MACHINES + branchId);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const postMachineStatus = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: any) => void,
  data: {
    actionName: string;
    machineId: string;
    actionTriggeredAt: string;
    actionCategory: string;
  },
) => {
  console.log(data);
  try {
    const response = await axios.post(ENDPOINT + MACHINE_ACTIONS_CREATE, data);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};



export const getMachineActions = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: any) => void,
) => {
  try {
    const response = await axios.get(ENDPOINT + MACHINE_ACTIONS);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
