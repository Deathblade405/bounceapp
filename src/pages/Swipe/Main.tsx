import React from 'react';
import {StyleSheet, SafeAreaView} from 'react-native';
import Swiper from 'react-native-swiper';
import O_Registration from '../Register/Main';
import UserSections from '../List/List';

const SwiperComponent = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Swiper loop={false} showsPagination={false}>
        <O_Registration />
        <UserSections />
        {/* <EditUser /> */}
      </Swiper>
    </SafeAreaView>
  );
};

export default SwiperComponent;

const styles = StyleSheet.create({
  container: {flex: 1},
  slide: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  text: {fontSize: 20, fontWeight: 'bold', color: 'white'},
});
