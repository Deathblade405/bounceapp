import {Button, StyleSheet, Text, View} from 'react-native';
import {NativeModules} from 'react-native';

import React from 'react';
interface ErrorBoxProps {
  text: string;
  reload?: boolean;
}
const ErrorBox = (props: ErrorBoxProps) => {
  return (
    <View style={styles.errorBoxContainer}>
      <Text style={styles.errorText}>{props.text}</Text>
      {props.reload && (
        <Button
          title="Reload"
          onPress={() => {
            NativeModules.DevSettings.reload();
          }}
        />
      )}
    </View>
  );
};

export default ErrorBox;
const styles = StyleSheet.create({
  errorBoxContainer: {
    position: 'absolute',
    top: 0,
    flexDirection: 'row',
    gap: 20,
    left: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  errorText: {
    textAlign: 'center',
    alignSelf: 'center',
    fontSize: 20,
    color: 'red',
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});
