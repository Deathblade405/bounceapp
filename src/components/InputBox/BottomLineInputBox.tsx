import {TextField} from 'rn-material-ui-textfield';
import React from 'react';
import {KeyboardType, StyleSheet} from 'react-native';

interface BottomLineInputBoxProps {
  value: string;
  onChange: (nwValue: string, key: string) => void;
  type: KeyboardType;
  disabled?: boolean;
  userKey: string;
  placeHolder?: string;
  error?: boolean;
}

const BottomLineInputBox = (props: BottomLineInputBoxProps) => {
  return (
    <TextField
      disabled={props.disabled}
      autocorrect={false}
      keyboardType={props.type}
      error={props.error}
      returnKeyType="next"
      placeholder={props.placeHolder}
      errorColor="red"
      labelTextStyle={styles.labelTextStyles}
      value={props.value}
      containerStyles={{ backgroundColor: 'red'}}
      onChangeText={(e: string) => props.onChange(e, props.userKey)}
    />
  );
};

export default BottomLineInputBox;

const styles = StyleSheet.create({
  labelTextStyles: {
    position: 'absolute',
    left: '66.5%',
    textTransform: 'capitalize',
  },

});
