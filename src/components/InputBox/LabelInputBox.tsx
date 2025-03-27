import {OutlinedTextField} from 'rn-material-ui-textfield';
import React from 'react';
import {KeyboardType, StyleSheet} from 'react-native';

interface LabelInputBoxProps {
  label: string;
  value: string;
  onChange: (nwValue: string, key: string) => void;
  type: KeyboardType;
  disabled?: boolean;
  userKey: string;
  placeHolder?: string;
  fontSize?: number;
  error?: boolean;
  labelFontSize?: number;
  onFocus?: (e: any) => void;
}

const LabelInputBox = (props: LabelInputBoxProps) => {
  return (
    <OutlinedTextField
      disabled={props.disabled}
      label={props.label}
      fontSize={props.fontSize || 14}
      autocorrect={false}
      keyboardType={props.type}
      labelFontSize={props.labelFontSize || 14}
      error={props.error}
      returnKeyType="next"
      errorColor="red"
      onFocus={props.onFocus}
      value={props.value}
      containerStyles={{elevation: 0, zIndex: 0}}
      labelTextStyle={styles.labelTextStyles}
      onChangeText={(e: string) => props.onChange(e, props.userKey)}
    />
  );
};

export default LabelInputBox;

const styles = StyleSheet.create({
  labelTextStyles: {
    position: 'absolute',
    left: '66.5%',
    elevation: 0,
    zIndex: -1,
    textTransform: 'capitalize',
  },
});
