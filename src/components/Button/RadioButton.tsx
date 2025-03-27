import Icon from 'react-native-vector-icons/Ionicons';
import React from 'react';
import {DEFAULT_ICON_SIZE} from '../../data/global';

interface RadioButtonInterface {
  checked: boolean;
  color?: string;
  size?: number;
  onPress: () => void;
}
// radio-button-off
// radio-button-on

const RadioButton = (props: RadioButtonInterface) => {
  if (props.checked) {
    return (
      <Icon
        name="radio-button-on"
        size={props.size || DEFAULT_ICON_SIZE}
        color={props.color}
        onPress={e => {
          e.stopPropagation();
          props.onPress();
        }}
      />
    );
  }
  return (
    <Icon
      name="radio-button-off"
      size={props.size || DEFAULT_ICON_SIZE}
      color={props.color}
      onPress={e => {
        e.stopPropagation();
        props.onPress();
      }}
    />
  );
};

export default RadioButton;
