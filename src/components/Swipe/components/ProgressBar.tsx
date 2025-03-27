/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import { minutesConvertor } from '../../../utils/time';

interface ProgressBarProps {
  barLength: number;
}

export const ProgressBarTimer = (props: ProgressBarProps) => {
  return (
    <Text style={styles.progressNumber}>
      {minutesConvertor(props.barLength)} min
    </Text>
  );
};


export const ProgressBar = (props: ProgressBarProps) => {
  const [parentWidth, setParentWidth] = useState(0);
  const [childWidth, setChildWidth] = useState(0);
  const [cutRadius, setCutRadius] = useState(false);
  useEffect(() => {
    const width = props.barLength + 30 + 0.2;
    setChildWidth(width);
    if (cutRadius) {
      return;
    }
    if (width >= parentWidth - 25 && parentWidth !== 0) {
      setCutRadius(true);
    }
  }, [props.barLength, cutRadius, parentWidth]);
  return (
    <View
      onLayout={event => {
        const {width} = event.nativeEvent.layout;
        setParentWidth(width);
      }}
      style={styles.progressParentContainer}>
      <View
        style={{
          ...styles.progressBarContainer,
          width: cutRadius ? '100%' : childWidth,
          borderTopRightRadius: cutRadius ? 50 : 0,
          borderBottomRightRadius: cutRadius ? 50 : 0,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  progressBarContainer: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
    backgroundColor: 'rgba(179, 249, 184, 1)',
  },
  progressParentContainer: {
    position: 'absolute',
    left: 0,
    height: '100%',
    width: '100%',
    overflow: 'hidden',
    zIndex: -10,
  },
  progressNumber: {
    fontSize: 24,
    color: 'black',
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    fontWeight: '500',
  },
});



// const GetComponents = () => {
//   const arr = [];
//   if (swipeState == E_SwipeState.Completed && rideState === E_RideState.STARTED) { 
//     arr.push(<ProgressBar barLength={timer} />);
//   }
//   if (swipeState === E_SwipeState.Completed && rideState === E_RideState.STARTED) { 
//     arr
//   }
// }