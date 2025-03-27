import axios, {AxiosResponse} from 'axios';
import {EVENT_END_POINT, GET_SCORE_ALLOCATION} from './url_config';

export const getDisplayTable = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  try {
    const response = await axios.get(EVENT_END_POINT + GET_SCORE_ALLOCATION);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
