import {useRef, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {RNCamera} from 'react-native-camera';
import React from 'react';
import Snackbar from 'react-native-snackbar';
import {DEFAULT_SNACK_ERROR, DEFAULT_SNACK_TIME} from '../../data/global';
import Button from '../Button/Button';

interface TakeSelfieProps {
  onSuccess: () => void;
  handleSelfieUri: (uri: string) => void;
}
const TakeSelfie = (props: TakeSelfieProps) => {
  const [picData, setPicData] = useState<null | {
    base64: string;
    height: string;
    uri: string;
  }>(null);
  const cameraRef = useRef<any>(null);
  const capturePicture = async () => {
    if (!cameraRef || !cameraRef.current) {
      return Snackbar.show({
        text: 'Unable to click picture. Try again later',
        backgroundColor: DEFAULT_SNACK_ERROR,
        duration: DEFAULT_SNACK_TIME,
      });
    }
    const options = {quality: 0.5, base64: true};
    const data = await cameraRef.current.takePictureAsync(options);
    props.handleSelfieUri(data.uri);
    setPicData(data);
  };

  const clickHandler = () => {
    if (picData) {
      setPicData(null);
    } else {
      capturePicture();
    }
  };

  return (
    <View style={styles.selfieContainer}>
      <View style={styles.cameraContainer}>
        {picData ? (
          <Image style={{...styles.cameraStyles}} source={{uri: picData.uri}} />
        ) : (
          <RNCamera
            ref={cameraRef}
            type={RNCamera.Constants.Type.front}
            style={styles.cameraStyles}
            androidCameraPermissionOptions={{
              message: 'We need your permission to use the camera',
              title: 'Permission to use the camera',
              buttonPositive: 'Ok',
              buttonNegative: 'Cancel',
            }}
          />
        )}
      </View>
      <View style={styles.buttonContainer}>
        <Button
          onPress={clickHandler}
          text={picData ? 'Retake Selfie' : 'Take Selfie'}
          disabled={false}
        />
        {picData && (
          <Button
            onPress={props.onSuccess}
            text="Confirm"
            disabled={false}
            bgColor="rgba(100, 224, 100, 1)"
          />
        )}
      </View>
    </View>
  );
};

export default TakeSelfie;
const styles = StyleSheet.create({
  selfieContainer: {
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    gap: 14,
  },
  cameraContainer: {
    height: '70%',
    justifyContent: 'center',
  },
  buttonContainer: {
    height: '30%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
  },
  cameraStyles: {
    height: 300,
    width: 300,
    margin: 'auto',
    backgroundColor: 'black',
  },
});
