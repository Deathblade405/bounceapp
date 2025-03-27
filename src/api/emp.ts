import axios, { AxiosResponse} from 'axios';
import {EMP, EMP_ENDPOINT} from './url_config';

export const getEmp = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  try {
    const response = await axios.get(EMP_ENDPOINT + EMP);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const getEmpShift = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  empId: string,
) => {
  try {
    const response = await axios.get(EMP_ENDPOINT + EMP + empId);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
