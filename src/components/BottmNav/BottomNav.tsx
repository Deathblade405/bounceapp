import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {getNavTabs} from '../../utils/getNavTabs';
import {useLocation, useNavigate} from 'react-router-native';
import {APP_DEFAULTS} from '../../data/global';

const BottomTabs = () => {
  const tabs = getNavTabs();
  const {state} = useLocation();
  const [active, setActive] = useState(
    state?.active ||
      (APP_DEFAULTS.usable === 'operator' ? 'score' : 'register'),
  );
  const dimensions = useWindowDimensions();
  const navigate = useNavigate();

  return (
    <View style={[styles.bottomNavContainer, {width: dimensions.width}]}>
      <View style={styles.menuIconStylesContainer}>
        {tabs.map((tab, i) => {
          return (
            <TouchableOpacity
              onPress={() => {
                setActive(tab.name);
                navigate(tab.route, {state: {active: tab.name}});
              }}
              style={[
                styles.navStyle,
                {
                  transform:
                    active === tab.name ? [{scale: 1.1}] : [{scale: 1}],
                },
              ]}
              key={i}>
              {tab.icon(active === tab.name)}
              <Text
                style={[
                  styles.textStyle,
                  // eslint-disable-next-line react-native/no-inline-styles
                  {
                    color:
                      active === tab.name ? 'rgba(65, 142, 214, 1)' : 'black',
                  },
                ]}>
                {tab.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  bottomNavContainer: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 18,
    backgroundColor: 'white',
    justifyContent: 'space-between',
  },

  textStyle: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
    color: 'black',
  },
  navStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  menuIconStylesContainer: {
    height: '100%',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    justifyContent:
      APP_DEFAULTS.usable === 'reception' ? 'center' : 'space-between',
    gap: APP_DEFAULTS.usable === 'reception' ? 30 : 0,
  },
  openContainer: {
    width: 45,
    height: 45,
    borderRadius: 30,
    textAlign: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(65, 142, 214, 1)',
    justifyContent: 'center',
  },
  iconStyle: {
    color: 'white',
    margin: 'auto',
  },
});
