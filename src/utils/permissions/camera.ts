import {PermissionsAndroid} from 'react-native';

export const requestCameraPermission = async (
  onAccept: (key: string) => void,
  onReject: (key: string) => void,
) => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Teho Tournament App',
        message: 'App needs permission to access camera ',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      onAccept('camera');
    } else {
      onReject('camera');
    }
  } catch (err) {
    console.warn(err);
  }
};
