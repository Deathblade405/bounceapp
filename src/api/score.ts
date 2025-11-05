import axios, {AxiosResponse} from 'axios';
import {
  CREATE_SCORE,
  EVENT_END_POINT,
  GET_BEST_SCORES,
  GET_SCORE_COUNT_MONTH,
  GET_SCORE_COUNT_TODAY,
  GET_SCORES,
  PATH_LOCO,
  UPDATE_SCORE,
  UPDATE_TAG,
} from './url_config';
import { CustomURLSearchParams } from './UrlConfig';

export const convertScoreToTime = (score: number): { minutes: number; seconds: number; milliseconds: number; } => {
  const totalSeconds = (score / 300) * 540;
  const minutes = Math.min(Math.floor(totalSeconds / 60), 9); // Ensure minutes do not exceed 9
  const seconds = Math.floor(totalSeconds % 60);
  const milliseconds = Math.round((totalSeconds - Math.floor(totalSeconds)) * 1000);
  
  return { minutes, seconds, milliseconds };
};

export const createScore = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  scoreData: {
    minutes: number;
    seconds: number;
    milliseconds: number;
    userId: string;
    gameId: string;
  },

) => {
  if (scoreData.minutes > 9) {
    return onReject(new Error('Minutes cannot exceed 9'));
  }
    const { minutes, seconds, milliseconds } = convertScoreToTime(scoreData.minutes); // Use scoreData.minutes for conversion
  const formattedTime = `${minutes}:${seconds}:${milliseconds}`;
  const d = {
    score_time: formattedTime,
    game_id: scoreData.gameId.toUpperCase(),
    player_id: scoreData.userId,
  };

  console.log(d);
  try {
    const response = await axios.post(EVENT_END_POINT + CREATE_SCORE, d);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const getScore = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  data: {
    gameId?: string;
    playerId?: string;
    sortBy?: 'score_value' | 'points_value';
  },
) => {
  try {
    const params = new CustomURLSearchParams();
    if (data.gameId) {
      params.set('game_id', data.gameId.toUpperCase());
    }
    if (data.playerId) {
      params.set('player_id', data.playerId);
    }
    if (data.sortBy) {
      params.set('sortBy', data.sortBy);
    } else {
      params.set('sortBy', 'points_value');
    }
    console.log(EVENT_END_POINT + GET_SCORES + '?' + params.toString());

    const response = await axios.get(
      EVENT_END_POINT + GET_SCORES + '?' + params.toString(),
    );
    console.log(response.data);

    onAccept(response);
  } catch (e) {
    console.log(e);
    onReject(e);
  }
};

export const getBestScores = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (e: unknown) => void,
  playerId: string,
) => {
  try {
    const url = new CustomURLSearchParams();
    url.set('player_id', playerId);
    const response = await axios.get(
      EVENT_END_POINT + GET_BEST_SCORES + '?' + url.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const getScoreTodayCount = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  console.log('fetching score data');
  try {
    const response = await axios.get(EVENT_END_POINT + GET_SCORE_COUNT_TODAY);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const getScoreMonthCount = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
) => {
  try {
    console.log('fetching score data');

    const response = await axios.get(EVENT_END_POINT + GET_SCORE_COUNT_MONTH);
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};

export const changeScore = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  score: {
    minutes: number;
    seconds: number;
    milliseconds: number;
    scoreId: number;
  },
) => {
  if (score.minutes > 9) {
    return onReject(new Error('Minutes cannot exceed 9'));
  }

  const { minutes, seconds, milliseconds } = convertScoreToTime(score.minutes); // Use score.minutes for conversion
  const formattedTime = `${minutes}:${seconds}:${milliseconds}`;

  try {
    const url = new CustomURLSearchParams();
    url.set('new_score_time', formattedTime);
    url.set('scoreId', score.scoreId.toString());

    const response = await axios.put(
      PATH_LOCO + UPDATE_SCORE + '?' + url.toString(),
    );
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};


export const editTag = async (
  onAccept: (response: AxiosResponse) => void,
  onReject: (error: unknown) => void,
  info: {userId: number; gamerTag: any},
) => {
  try {
    const url = new CustomURLSearchParams();
    url.set('new_gamertag', info.gamerTag.toString());
    url.set('userId', info.userId.toString());
    const response = await axios.put(PATH_LOCO + UPDATE_TAG + '?' + url.toString());
    onAccept(response);
  } catch (e) {
    onReject(e);
  }
};
