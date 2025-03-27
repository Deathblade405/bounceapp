/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {E_RideState, E_SwipeState} from '../../types/swipe';
import {ProgressBar, ProgressBarTimer} from './components/ProgressBar';
import RideCompleted from './components/RideCompleted';
import StopButton from './components/StopButton';
import {E_MachineState, T_machineRequestState} from '../../types/machine';
import {ONE_RIDE_TIME} from '../../data/global';
import CustomSwipe from './components/CustomSwipe';
import {E_PageState} from '../../types/state';
import CustomLoader from '../Loader/CustomLoader';
import {T_machineActions} from '../../types/machineActions';
import {getTotalRides} from '../../utils/getTotalRides';
interface CustomSwipeButtonProps {
  activeState: E_MachineState;
  color: string;
  machineId: string;
  swipeSuccess: (machineId: string) => void;
  machineRequest: T_machineRequestState;
  machineActions: T_machineActions[];
  swipeEnd: (machineId: string, successCallback: () => void) => void;
}

const SwipeButtonLayout = (props: CustomSwipeButtonProps) => {
  const [iconPressed, setIconPressed] = useState(false);
  const [swipeState, setSwipeState] = useState<E_SwipeState>(
    E_SwipeState.unknown,
  );

  const [rideState, setRideState] = useState(E_RideState.UNKNOWN);

  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let id: any;
    if (
      swipeState === E_SwipeState.Completed &&
      rideState === E_RideState.STARTED
    ) {
      if (timer === ONE_RIDE_TIME) {
        props.swipeEnd(props.machineId, () =>
          setRideState(E_RideState.COMPLETED),
        );
        return;
      }
      id = setTimeout(() => {
        setTimer(timer + 1);
      }, 1000);
    }
    return () => {
      clearTimeout(id);
    };
  }, [swipeState, timer, rideState]);

  const rideCompleted = () => {
    setTimeout(() => {
      resetStates();
    }, 2000);
  };

  useEffect(() => {
    if (props.machineRequest.state === E_PageState.REJECTED) {
      resetStates();
    }
  }, [props.machineRequest]);

  const resetStates = () => {
    setTimer(0);
    setRideState(E_RideState.UNKNOWN);
    setIconPressed(false);
    setSwipeState(E_SwipeState.unknown);
  };

  const rideStopHandler = () => {
    if (iconPressed) {
      props.swipeEnd(props.machineId, () =>
        setRideState(E_RideState.COMPLETED),
      );
    } else {
      setIconPressed(true);
    }
  };

  const rideStartHandler = () => {
    setSwipeState(E_SwipeState.Completed);
    setRideState(E_RideState.STARTED);
    props.swipeSuccess(props.machineId);
  };

  // eslint-disable-next-line react/no-unstable-nested-components
  const GetComponents = () => {
    const arr = [];
    if (props.machineRequest.state === E_PageState.LOADING) {
      arr.push(<CustomLoader />);
      return arr;
    }
    if (
      swipeState === E_SwipeState.Completed &&
      rideState === E_RideState.STARTED
    ) {
      arr.push(<ProgressBar barLength={timer} />);
    }
    if (
      swipeState === E_SwipeState.Completed &&
      rideState === E_RideState.STARTED
    ) {
      arr.push(<ProgressBarTimer barLength={timer} />);
    }

    if (rideState === E_RideState.COMPLETED) {
      arr.push(
        <RideCompleted
          rideCount={getTotalRides(props.machineId, props.machineActions)}
          barLength={timer}
          onRideComplete={rideCompleted}
        />,
      );
    }

    if (
      swipeState === E_SwipeState.Completed &&
      rideState === E_RideState.STARTED
    ) {
      arr.push(
        <StopButton clickHandler={rideStopHandler} iconPressed={iconPressed} />,
      );
    }

    if (
      swipeState === E_SwipeState.unknown &&
      rideState === E_RideState.UNKNOWN
    ) {
      arr.push(
        <CustomSwipe
          onSwipeSuccess={rideStartHandler}
          thumbColor={props.color}
          marginLeft={10}
        />,
      );
    }
    return arr;
  };

  return <View style={styles.swipeButtonContainer}>{GetComponents()}</View>;
};

export default SwipeButtonLayout;

const styles = StyleSheet.create({
  swipeButtonContainer: {
    borderRadius: 50,
    height: '90%',
    backgroundColor: 'white',
    elevation: 8,
    alignItems: 'center',
    flexDirection: 'row',
    shadowOffset: {
      width: 2,
      height: 2,
    },
    position: 'relative',
    justifyContent: 'center',
    shadowColor: 'black',
  },
});
