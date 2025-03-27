/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {minutesConvertor} from '../../../utils/time';
import AntIcon from 'react-native-vector-icons/AntDesign';
import {useEffect} from 'react';
import {DEFAULT_ICON_SIZE} from '../../../data/global';
interface RideCompletedProps {
  barLength: number;
  onRideComplete: () => void;
  rideCount: number;
}

const RideCompleted = (props: RideCompletedProps) => {
  useEffect(() => {
    props.onRideComplete();
  }, []);

  return (
    <View style={styles.rideCompletedContainer}>
      <AntIcon
        name="check"
        size={DEFAULT_ICON_SIZE - 8}
        style={styles.iconStyle}
      />
      <Text style={styles.rideCompletedText}>
        Ride {props.rideCount}: {minutesConvertor(props.barLength)} min
      </Text>
    </View>
  );
};

export default RideCompleted;
const styles = StyleSheet.create({
  rideCompletedContainer: {
    backgroundColor: 'rgba(179, 249, 184, 1)',
    width: '100%',
    textAlign: 'center',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    flexDirection: 'row',
    gap: 6,
  },
  rideCompletedText: {
    color: 'black',
    fontSize: 20,
    fontWeight: '500',
  },
  iconStyle: {
    backgroundColor: 'rgba(61, 204, 79, 1)',
    borderRadius: 50,
    color: 'white',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
