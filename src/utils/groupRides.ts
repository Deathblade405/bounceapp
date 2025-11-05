import {Simulators} from '../data/global';
import {T_machineActions} from '../types/machineActions';

export const groupMachineRides = (machineActions: T_machineActions[]) => {
  const arr = [];

  for (const sim of Simulators) {
    arr.push({
      label: sim.name,
      value: 0,
      displayName: sim.id,
      frontColor: sim.color,
    });
  }
  let date = new Date().setHours(0, 0, 0, 0);
  const todayStartUnix = Math.floor(new Date(date).getTime() / 1000);
  date = new Date().setHours(23, 59, 0);
  const todayEndUnix = Math.floor(new Date(date).getTime() / 1000);
  for (const action of machineActions) {
    console.log(machineActions.length);
    const actionUnix = action.unixTimeStamp;
    const index = arr.findIndex(
      el =>
        el.displayName === action.machine.displayName &&
        action.value === 'ON' &&
        actionUnix > todayStartUnix &&
        actionUnix < todayEndUnix,
    );
    if (index < 0) {
      continue;
    }
    arr[index].value++;
  }

  return arr;
};
