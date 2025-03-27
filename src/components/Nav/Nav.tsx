/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Icons from 'react-native-vector-icons/Feather';

import {DEFAULT_ICON_SIZE} from '../../data/global';
import {horizontalScale} from '../../utils/metrics';

interface NavProps {
  title: string;
  showClientLogo?: boolean;
}
const Nav = (props: NavProps) => {
  const titleWidth = props.showClientLogo ? '70%' : '80%';
  const propsWidth = props.showClientLogo ? '15%' : '10%';
  const iconWidth = props.showClientLogo ? '15%' : '10%';
  return (
    <SafeAreaView style={styles.parentContainer}>
      <View style={{...styles.icon, width: iconWidth}}></View>

      <View style={{...styles.titleBox, width: titleWidth}}>
        <Text style={styles.text}>{props.title}</Text>
      </View>
      <View
        style={{
          ...styles.icon,
          width: propsWidth,
          display: props.showClientLogo ? 'flex' : 'none',
        }}>
        <Icons name="menu" size={DEFAULT_ICON_SIZE} color={'black'} />
      </View>
    </SafeAreaView>
  );
};
export default Nav;

const styles = StyleSheet.create({
  parentContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
    padding: horizontalScale(14),
    shadowColor: 'black',
    elevation: 5,
    backgroundColor: 'white',
    shadowOpacity: 1,
  },
  icon: {
    alignItems: 'center',
    position: 'relative',
  },
  titleBox: {
    color: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    color: 'black',
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});



