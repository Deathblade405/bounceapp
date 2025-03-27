import {Dimensions, SafeAreaView, StyleSheet, View} from 'react-native';
import Nav from '../../components/Nav/Nav';
import React from 'react';
import {NAV_HEIGHT} from '../../data/global';
import BottomTabsCopy from '../../components/BottmNav/BottmNavCopy';

interface OutLayProps {
  title: string;
  children: JSX.Element;
}

const Outlay = (props: OutLayProps) => {
  return (
    <SafeAreaView style={styles.outlayContainer}>
      <View style={styles.navContainer}>
        <Nav title={props.title} />
      </View>
      <View
        style={{
          ...styles.outlayChildContainer,
          height: Dimensions.get('window').height - NAV_HEIGHT,
        }}>
        {props.children}
      </View>
      {/* <View style={styles.bottomNavContainer}>
        <BottomTabsCopy />
      </View> */}
    </SafeAreaView>
  );
};

export default Outlay;

const styles = StyleSheet.create({
  outlayContainer: {
    height: '100%',
    width: '100%',
  },
  navContainer: {
    height: NAV_HEIGHT,
  },
  outlayChildContainer: {
    flex: 1,
  },
});
