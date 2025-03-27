/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import SwipeButton from 'rn-swipe-button';
import {DEFAULT_ICON_SIZE} from '../../../data/global';
interface CustomSwipeProps {
  onSwipeSuccess: () => void;
  thumbColor: string;
  marginLeft: number;
  thumbTextColor?: string;
  disabled?: boolean;
  thumbContent?: string;
}

const CustomSwipe = (props: CustomSwipeProps) => {
  const CheckoutButton = () => {
    return (
      <View
        style={{
          ...styles.checkOutButtonContainer,
          backgroundColor: props.thumbColor,
        }}>
        <Text
          style={{
            ...styles.checkoutButtonText,
            color: props.thumbTextColor || 'white',
          }}>
          {props.thumbContent || 'Start'}
        </Text>

        <Icon
          name="arrow-right"
          size={DEFAULT_ICON_SIZE - 10}
          color={props.thumbTextColor || 'white'}
          style={styles.iconStyle}
        />
      </View>
    );
  };
  return (
    <SwipeButton
      disableResetOnTap
      onSwipeSuccess={() => props.onSwipeSuccess()}
      railBackgroundColor="#fff"
      railFillBorderColor="#fff"
      screenReaderEnabled={true}
      width={'100%'}
      railStyles={{
        marginLeft: props.marginLeft,
      }}
      disabled={props.disabled || false}
      railFillBackgroundColor="#fff"
      thumbIconWidth={100}
      thumbIconBackgroundColor={props.thumbColor}
      disabledRailBackgroundColor="white"
      disabledThumbIconBackgroundColor="white"
      disabledThumbIconBorderColor="white"
      thumbIconBorderColor="white"
      railBorderColor="white"
      thumbIconStyles={{
        backgroundColor: props.thumbColor,
      }}
      thumbIconComponent={CheckoutButton as any}
      title=""
    />
  );
};

export default CustomSwipe;

const styles = StyleSheet.create({
  checkOutButtonContainer: {
    borderRadius: 50,
    height: 80,
    width: 100,
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    zIndex: 10,
    borderColor: 'white',
  },
  checkoutButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  iconStyle: {
    marginTop: 1.5,
  },
});
