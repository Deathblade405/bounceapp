import axios, {AxiosResponse} from 'axios';
import {EMP_ENDPOINT, EMP_SHIFT_END, EMP_SHIFT_START} from './url_config';

export const startShift = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  data: {
    empId: string;
    shiftStartedAt: number;
  },
) => {
  try {
    const response = await axios.post(EMP_ENDPOINT + EMP_SHIFT_START, data);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const endShift = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  data: {
    shiftId: string;
    shiftEndedAt: number;
  },
) => {
  try {
    const response = await axios.post(EMP_ENDPOINT + EMP_SHIFT_END, data);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
