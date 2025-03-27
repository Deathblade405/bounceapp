/* eslint-disable radix */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { initialUser, t_user } from '../../types/user';
import Icon from 'react-native-vector-icons/Entypo';
import { useLocation } from 'react-router-native';
import { E_PageState } from '../../types/state';
import { AxiosResponse, HttpStatusCode } from 'axios';
import { Assets, DEFAULT_ICON_SIZE, DEFAULT_SNACK_ERROR, DEFAULT_SNACK_SUCCESS, DEFAULT_SNACK_TIME, NAV_HEIGHT } from '../../data/global';
import Snackbar from 'react-native-snackbar';
import { createPlayer } from '../../api/player';
import RoundedButton from '../../components/Button/RoundedButton';
import CustomLoader from '../../components/Loader/CustomLoader';
import Outlay from '../Outlay/Outlay';
import UserInfo from './components/UserInfo/UserInfo';

const Registration = () => {
  const [user, setUser] = useState<t_user>(initialUser);
  const [takeSelfieClicked, setTakeSelfieClicked] = useState(false);
  const dimensions = useWindowDimensions();
  const {state} = useLocation();
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [pageState, setPageState] = useState(E_PageState.UNKNOWN);

  useEffect(() => {
    if (!state) {
      return;
    }
    const nwUser: t_user = {...user};
    if (state.phoneNumber) {
      nwUser.phoneNumber = state.phoneNumber;
    }
    if (state.dob) {
      nwUser.dob = state.dob;
    }
    if (state.name) {
      nwUser.name = state.name;
    }
    setUser(nwUser);
  }, []);

  const checkDisabled = () => {
    if (isNaN(parseInt(user.phoneNumber))) {
      return true;
    }
    if (user.dob.length <= 0) {
      return true;
    }
    if (user.phoneNumber.length !== 10) {
      return true;
    }
    if (user.name.length <= 0) {
      return true;
    }
  };

  useEffect(() => {
    Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
  }, []);



  const changeHandler = (nwValue: string, key: string) => {
    if (key === 'phoneNumber' && nwValue.length > 10 && nwValue !== '') {
      return;
    }
    setUser({...user, [key]: nwValue});
  };

  const registrationHandler = () => {
    setPageState(E_PageState.LOADING);
    const onAccept = (response: AxiosResponse) => {
      if (response.status === HttpStatusCode.Ok) {
        setPageState(E_PageState.ACCEPTED);
        Snackbar.show({
          text: 'Registered Successfully',
          backgroundColor: DEFAULT_SNACK_SUCCESS,
          duration: DEFAULT_SNACK_TIME,
        });
        setUser(initialUser);
        // navigate('/');
      } else {
        Snackbar.show({
          text: 'Error occurred while registering',
          backgroundColor: DEFAULT_SNACK_ERROR,
          duration: DEFAULT_SNACK_TIME,
        });
        setPageState(E_PageState.REJECTED);
      }
    };

    const onReject = (e: unknown) => {
      console.log(e);
      Snackbar.show({
        text: 'Error occurred while registering',
        backgroundColor: DEFAULT_SNACK_ERROR,
        duration: DEFAULT_SNACK_TIME,
      });
      setPageState(E_PageState.REJECTED);
    };
    createPlayer(onAccept, onReject, {
      dob: user.dob,
      name: user.name,
      phoneNumber: user.phoneNumber,
      avatar: user.av || Assets.defaultAv.link,
      gamer_tag: user.gamerTag,
    });
  };


  return (
    <SafeAreaView style={styles.registrationContainer}>
      {takeSelfieClicked && (
        <View
          style={{
            ...styles.takeSelfieOverlayContainer,
            height: dimensions.height - NAV_HEIGHT,
            width: dimensions.width,
          }}>
          <View style={styles.takeSelfieContainer}>
            <View style={styles.iconStyle}>
              <Icon
                name="cross"
                onPress={() => setTakeSelfieClicked(false)}
                size={DEFAULT_ICON_SIZE - 5}
                color={'black'}
              />
            </View>
            <View>
              {/* <TakeSelfie
                handleSelfieUri={handleSelfieUri}
                onSuccess={() => setTakeSelfieClicked(false)}
              /> */}
            </View>
          </View>
        </View>
      )}
      {/* <View style={styles.editInfoContainer}>
        <FontAwesome
          name="edit"
          onPress={() => setEditClicked(true)}
          size={DEFAULT_ICON_SIZE}
          color={'black'}
        />s
      </View> */}
      <View style={styles.userInfoContainer}>
        <UserInfo
          user={user}
          userInfoHandler={changeHandler}
        />
      </View>
      {!keyboardOpen && (
        <React.Fragment>
          {/* <View style={styles.userAvContainer}>
            <UserAv
              handleAvatarChange={handleAvChange}
              user={user}
              showTakeSelfiePopup={() => setTakeSelfieClicked(true)}
            />
          </View> */}
          <View style={styles.registerContainer}>
            {pageState !== E_PageState.LOADING && (
              <RoundedButton
                disabled={checkDisabled()}
                onPress={registrationHandler}
                text="Register"
              />
            )}
            {pageState === E_PageState.LOADING && <CustomLoader />}
          </View>
        </React.Fragment>
      )}
    </SafeAreaView>
  );
};

const O_Registration = () => {
  return <Outlay children={<Registration />} title="Registration" />;
};
export default O_Registration;

const styles = StyleSheet.create({
  registrationContainer: {
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    paddingLeft: 14,
    paddingRight: 14,
    paddingTop: 10,
    zIndex: 10,
    position: 'relative',
  },
  keyboardOpenStyle: {
    position: 'absolute',
    bottom: 0,
  },
  userInfoContainer: {
    flexDirection: 'column',
    paddingTop: 5,
    height: '43%',
  },
  userAvContainer: {
    height: '38%',
  },
  takeSelfieOverlayContainer: {
    position: 'absolute',
    flexDirection: 'column',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
    height: '100%',
    width: '100%',
  },
  takeSelfieContainer: {
    height: '90%',
    width: '90%',
    margin: 'auto',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    zIndex: 1000,
  },
  iconStyle: {
    color: 'black',
    marginLeft: 'auto',
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  registerContainer: {
    height: '8%',
    paddingTop: 10,
    width: 100,
    margin: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editInfoContainer: {
    height: '5%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});
