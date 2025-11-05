import axios, {AxiosResponse} from 'axios';
import {dateAndTime} from '../utils/dateAndTime';
import {
  EVENT_END_POINT,
  GET_TICKET_COUNT_MONTH,
  GET_TICKET_COUNT_TODAY,
  GET_TICKETS,
} from './url_config';
import { CustomURLSearchParams } from './UrlConfig';

export const getPreviousTickets = async (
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

export const getTicketTodayCount = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  try {
    const response = await axios.get(EVENT_END_POINT + GET_TICKET_COUNT_TODAY);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const getTicketMonthCount = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  try {
    const response = await axios.get(EVENT_END_POINT + GET_TICKET_COUNT_MONTH);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
