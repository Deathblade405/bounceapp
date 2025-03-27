import React from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';
import LoaderKit from 'react-native-loader-kit';

interface CustomLoaderProps {
  width?: number;
  height?: number;
  color?: string;
}

export const FullScreenLoader = (props: CustomLoaderProps) => {
  const dimensions = useWindowDimensions();
  return (
    <View
      style={{...styles.fullScreenLoaderContainer, height: dimensions.height}}>
      <CustomLoader height={props.height} width={props.width} />
    </View>
  );
};
const CustomLoader = (props: CustomLoaderProps) => {
  return (
    <React.Fragment>
      <LoaderKit
        style={{width: props.width || 50, height: props.height || 50}}
        name="CircleStrokeSpin"
        color={props.color || 'black'}
      />
    </React.Fragment>
  );
};

export const ContainerLoader = (props: CustomLoaderProps) => {
  return (
    <View style={parentLoaderStyles.loadingContainer}>
      <CustomLoader height={props.height} width={props.width} />
    </View>
  );
};

export default CustomLoader;

const styles = StyleSheet.create({
  fullScreenLoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const parentLoaderStyles = StyleSheet.create({
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
});
