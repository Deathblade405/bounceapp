/* eslint-disable react-native/no-inline-styles */
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';
import React from 'react';
import {DEFAULT_ICON_SIZE} from '../../../data/global';
interface StopButtonProps {
  iconPressed: boolean;
  clickHandler: () => void;
  text?: string;
}

const StopButton = (props: StopButtonProps) => {
  return (
    <View
      style={{
        width: props.iconPressed ? '95%' : '90%',
        justifyContent: 'center',
      }}>
      <TouchableOpacity
        style={{
          ...styles.crossIcon,
          backgroundColor: props.iconPressed
            ? 'rgba(255, 157, 157, 1)'
            : 'white',
          width: props.iconPressed ? (props.text ? 120 : 80) : 40,
          padding: props.iconPressed ? 10 : 0,
        }}
        onPress={props.clickHandler}>
        {props.iconPressed ? (
          <Text style={{...styles.checkoutButtonText}}>
            {props.text || 'Stop'}
          </Text>
        ) : (
          <Icon name="cross" size={DEFAULT_ICON_SIZE + 10} color={'red'} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default StopButton;

const styles = StyleSheet.create({
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
    textTransform: 'capitalize',
  },

  crossIcon: {
    borderColor: 'red',
    borderRadius: 50,
    borderWidth: 1.5,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
