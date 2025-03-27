import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';

interface InfiniteScrollProps {
  text: string;
}

const InfiniteScroll = (props: InfiniteScrollProps) => {
  const [left, setLeft] = useState(1);
  useEffect(() => {
    if (left > 360) {
      setLeft(0);
    }
    const id = setTimeout(() => {
      setLeft(left + 1);
    }, 5);
    return () => {
      clearTimeout(id);
    };
  }, [left]);
  return (
    <View style={{...styles.infiniteScrollContainer, left: left}}>
      <Text numberOfLines={1} style={styles.textStyle}>
        {props.text}
      </Text>
    </View>
  );
};

export default InfiniteScroll;

const styles = StyleSheet.create({
  infiniteScrollContainer: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    alignItems: 'center',
    flexDirection: 'row',
  },
  textStyle: {
    color: 'white',
  },
});
