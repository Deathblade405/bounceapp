import {T_machineActions} from '../types/machineActions';

export const getTotalRides = (
  machineId: string,
  machineActions: T_machineActions[],
) => {
  let date = new Date().setHours(0, 0, 0, 0);
  const todayStartUnix = Math.floor(new Date(date).getTime() / 1000);
  date = new Date().setHours(23, 59, 0);
  const todayEndUnix = Math.floor(new Date(date).getTime() / 1000);
  let count = 0;
  for (const action of machineActions) {
    const actionUnix = action.unixTimeStamp;
    if (
      action.machine._id === machineId &&
      action.value === 'ON' &&
      actionUnix > todayStartUnix &&
      actionUnix < todayEndUnix
    ) {
      count++;
    }
  }
  return count;
};
