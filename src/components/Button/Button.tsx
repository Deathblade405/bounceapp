import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {verticalScale} from '../../utils/metrics';

interface ButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  bgColor?: string;
}
const Button = (props: ButtonProps) => {
  return (
    <TouchableOpacity
      style={{
        ...styles.buttonContainer,
        backgroundColor: props.bgColor || 'rgba(24, 144, 255, 1)',
      }}
      disabled={props.disabled}
      onPress={props.onPress}>
      <Text style={styles.buttonText}>{props.text}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    padding: verticalScale(14),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '400',
  },
});
