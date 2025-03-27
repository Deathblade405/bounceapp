import {StyleSheet, View} from 'react-native';
import React from 'react';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {BarCodeReadEvent, RNCamera} from 'react-native-camera';
import Icon from 'react-native-vector-icons/Entypo';
import {DEFAULT_ICON_SIZE} from '../../data/global';
interface ScanQrProps {
  handleData: (date: BarCodeReadEvent) => void;
  showCrossIcon: boolean;
  handleCancel?: () => void;
  reactive?: boolean;
}
const ScanQr = (props: ScanQrProps) => {
  return (
    <View style={styles.scanQrContainer}>
      {props.showCrossIcon && (
        <View style={styles.crossIconStyle}>
          <Icon onPress={props.handleCancel} name="cross" size={DEFAULT_ICON_SIZE} color={'black'} />
        </View>
      )}
      <View style={styles.qrBoxContainer}>
        <QRCodeScanner
          cameraStyle={styles.rnCameraStyles}
          reactivate={props.reactive}
          reactivateTimeout={2000}
          onRead={d => {
            props.handleData(d);
          }}
          flashMode={RNCamera.Constants.FlashMode.off}
        />
      </View>
    </View>
  );
};

export default ScanQr;

const styles = StyleSheet.create({
  scanQrContainer: {
    height: '100%',
    width: '100%',
  },
  qrBoxContainer: {
    height: '80%',
    width: '100%',
  },
  rnCameraStyles: {
    height: '100%',
    width: 250,
    margin: 'auto',
  },
  crossIconStyle: {
    height: '15%',
  },
});
