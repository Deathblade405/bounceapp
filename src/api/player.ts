import axios, {AxiosResponse} from 'axios';
import {
  EDIT_USER,
  EVENT_END_POINT,
  GET_BY_PHONE,
  GET_PLAYER_WITH_ID,
  GET_PLAYER_WITH_PHONE,
  GET_TICKETS,
  PATH_LOCO,
} from './url_config';
import {dateAndTime} from '../utils/dateAndTime';
import { CustomURLSearchParams } from './UrlConfig';
const convertToYYYYDDMM = (date: string): string => {
  const parts = date.split('-'); // Split by '-'
  if (parts.length !== 3) return ''; // Return empty if format is incorrect

  const [day, month, year] = parts; // Extract parts
  return `${year}-${day}-${month}`; // Rearrange into YYYY-DD-MM
};
export const createPlayer = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  user: {
    name: string;
    dob: string;
    phoneNumber: string;
    avatar: string;
    gamer_tag?: string;
  },
) => {
  try {
    console.log({
      ...user,
      dob: convertToYYYYDDMM(user.dob),
      phone_number: user.phoneNumber,
      gamerTag: user.gamer_tag,
      avatarIndex: 2,
    });
    console.log(PATH_LOCO + '/registerCustomer' + `?needsTkt=true`);
    const response = await axios.post(
      PATH_LOCO + '/registerCustomer' + + `?needsTkt=true`,
      {
        ...user,
        dob: convertToYYYYDDMM(user.dob),
        phoneNumber: user.phoneNumber,
        avatarIndex: 2,
        gamerTag: user.gamer_tag,
      },
    );
    onAccept(response);
  } catch (e) {
    console.log(e);
    onReject(e);
  }
};

export const getPreviousRegistrations = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  data: {
    startDate: Date;
    endDate: Date;
  },
) => {
  try {
    const urlParams = new CustomURLSearchParams();
    urlParams.set('start_date', dateAndTime(data.startDate));
    urlParams.set('end_date', dateAndTime(data.endDate));
    const response = await axios.get(
      EVENT_END_POINT + GET_TICKETS + '?' + urlParams.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const findPlayerUsingPhone = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  phoneNumber: string,
) => {
  try {
    const url = new CustomURLSearchParams();
    url.set('mob', phoneNumber);
    const response = await axios.get(
      EVENT_END_POINT + GET_PLAYER_WITH_PHONE + '?' + url.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const findPlayerUsingPlayerId = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  id: string,
) => {
  try {
    const url = new CustomURLSearchParams();
    url.set('id', id);
    const response = await axios.get(
      EVENT_END_POINT + GET_PLAYER_WITH_ID + '?' + url.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const findUserWithPhone = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  phoneNumber: string,
) => {
  try {
    const url = new CustomURLSearchParams();
    url.set('phoneNumber', phoneNumber);
    const response = await axios.get(
      PATH_LOCO + GET_BY_PHONE + '?' + url.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const editUser = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  user: any,
) => {
  try {
    console.log(user);
    const response = await axios.put(PATH_LOCO + EDIT_USER, {...user});
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
