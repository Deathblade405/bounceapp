import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';

interface BorderButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  bgColor?: string;
  color?: string;
}
const BorderButton = (props: BorderButtonProps) => {
  return (
    <TouchableOpacity
      style={{
        ...styles.buttonContainer,
        borderColor: props.bgColor || 'rgba(65, 142, 214, 1)',
      }}
      disabled={props.disabled}
      onPress={props.onPress}>
      <Text style={styles.buttonText}>{props.text}</Text>
    </TouchableOpacity>
  );
};

export default BorderButton;

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    height: '100%',
    paddingLeft: 14,
    paddingRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    borderWidth: 1,
  },
  buttonText: {
    color: 'rgba(65, 142, 214, 1)',
    fontSize: 14,
    fontWeight: '500',
    textTransform: 'capitalize'
  },
});
