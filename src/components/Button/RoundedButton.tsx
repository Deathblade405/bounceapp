/* eslint-disable react-native/no-inline-styles */
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';

interface RoundedButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  bgColor?: string;
  startAdorement?: JSX.Element;
}
const RoundedButton = (props: RoundedButtonProps) => {
  return (
    <TouchableOpacity
      style={{
        ...styles.buttonContainer,
        gap: props.startAdorement ? 4 : 0,
        backgroundColor: props.disabled
          ? 'rgba(0, 0, 0, 0.4)'
          : props.bgColor || 'rgba(65, 142, 214, 1)',
      }}
      disabled={props.disabled}
      onPress={props.onPress}>
      {props.startAdorement}
      <Text style={styles.buttonText}>{props.text}</Text>
    </TouchableOpacity>
  );
};

export default RoundedButton;

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    height: '100%',
    paddingLeft: 14,
    paddingRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 50,
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
});
