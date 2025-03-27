/* eslint-disable react-native/no-inline-styles */
/* eslint-disable radix */
import {AxiosResponse, HttpStatusCode} from 'axios';
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import {findUserWithPhone} from '../../api/player';
import {E_PageState} from '../../types/state';
import {changeScore, editTag} from '../../api/score';
import LabelInputBox from '../InputBox/LabelInputBox';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  DEFAULT_ICON_SIZE,
  DEFAULT_SNACK_SUCCESS,
  DEFAULT_SNACK_TIME,
} from '../../data/global';
import Entypo from 'react-native-vector-icons/Entypo';
import CustomLoader from '../Loader/CustomLoader';
import Snackbar from 'react-native-snackbar';
type t_user = {
  name: string;
  phoneNumber: string;
  userId: string;
  gamerTag: string;
  dob: string;
  last5Scores: {scoreId: number; score: number; date: string}[]; // Array to store last 5 scores
};

const UserListScreen = () => {
  const [users, setUsers] = useState<t_user | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pageState, setPageState] = useState(E_PageState.UNKNOWN);
  const [clicked, setClicked] = useState({clicked: '', comp: '', index: -1});
  const [keyboardOpen] = useState(false);
  const fetchUserByPhone = () => {
    if (phoneNumber.length !== 10) {
      return Alert.alert('Phone Number!', 'Invalid phone number');
    }
    const onAccept = (response: AxiosResponse) => {
      if (response.status === HttpStatusCode.Ok) {
        setPageState(E_PageState.ACCEPTED);
        setUsers(response.data.data[0]);
      } else {
        setPageState(E_PageState.REJECTED);
        Alert.alert('User!', 'No user found!');
      }
    };
    const onReject = () => {
      setPageState(E_PageState.REJECTED);
      Alert.alert('User!', 'No user found!');
    };
    setPageState(E_PageState.LOADING);
    findUserWithPhone(onAccept, onReject, phoneNumber);
  };

  const handleSubmit = () => {
    fetchUserByPhone();
  };

  const handleSave = () => {
    if (!users) {
      return Alert.alert('User!', 'No user found!');
    }
    if (clicked.comp === 'tag') {
      updateTag();
    } else {
      editScore();
    }
  };

  const editScore = () => {
    if (!users) {
      return Alert.alert('User!', 'No user found!');
    }
    const onAccept = (response: AxiosResponse) => {
      if (response.status === HttpStatusCode.Ok) {
        setPageState(E_PageState.ACCEPTED);
        fetchUserByPhone();
        Snackbar.show({
          text: 'Updated!',
          backgroundColor: DEFAULT_SNACK_SUCCESS,
          duration: DEFAULT_SNACK_TIME,
        });
      } else {
        setPageState(E_PageState.REJECTED);
        Alert.alert('Score!', 'Error occured while editing the score');
      }
    };
    const onReject = () => {
      setPageState(E_PageState.REJECTED);
      Alert.alert('Score!', 'Error occured while editing the score');
    };
    setPageState(E_PageState.LOADING);
    changeScore(onAccept, onReject, {
      ...users.last5Scores[clicked.index],
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
  };
  const updateTag = () => {
    if (!users) {
      return Alert.alert('User!', 'No user found!');
    }
    const onAccept = (response: AxiosResponse) => {
      if (response.status === HttpStatusCode.Ok) {
        setPageState(E_PageState.ACCEPTED);
        fetchUserByPhone();
        Snackbar.show({
          text: 'Updated!',
          backgroundColor: DEFAULT_SNACK_SUCCESS,
          duration: DEFAULT_SNACK_TIME,
        });
      } else {
        setPageState(E_PageState.REJECTED);
        Alert.alert('Score!', 'Error occured while editing the score');
      }
    };
    const onReject = () => {
      setPageState(E_PageState.REJECTED);
      Alert.alert('Score!', 'Error occured while editing the score');
    };
    setPageState(E_PageState.LOADING);
    editTag(onAccept, onReject, {
      gamerTag: users.gamerTag,
      userId: users.userId as any,
    });
  };

  const changeHandler = (value: string) => {
    if (!users) {
      return;
    }
    if (clicked.clicked === 'tag') {
      console.log('going here!');
      setUsers({...users, gamerTag: value});
    } else {
      console.log('goifn heree ');
      const s = [...users.last5Scores];
      if (clicked.index < 0) {
        return;
      }
      if (value === '') {
        s[clicked.index] = {...s[clicked.index], score: value as any};
        setUsers({
          ...users,
          gamerTag: value,
          last5Scores: [...s],
        });
        return;
      }

      const val = parseInt(value);
      if (val > 300) {
        return;
      }
      if (isNaN(val)) {
        return;
      }
      s[clicked.index] = {...s[clicked.index], score: val};
      setUsers({...users, last5Scores: [...s]});
    }
  };

  const getFormattedDate = (dateString: string) => {
    const date = new Date(dateString);

    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${date.getDate()} ${
      monthNames[date.getMonth()]
    } ${date.getFullYear()}`;
  };

  // eslint-disable-next-line react/no-unstable-nested-components
  const getIcon = (value: string, comp: string, index: number) => {
    if (pageState === E_PageState.LOADING && clicked.clicked === value) {
      return <CustomLoader />;
    }
    if (clicked.clicked === value) {
      return (
        <View style={styles.actionContainer}>
          <AntDesign
            name="save"
            color={'white'}
            style={styles.saveStyle}
            onPress={handleSave}
            size={DEFAULT_ICON_SIZE - 5}
          />
          <Entypo
            name="cross"
            onPress={() => setClicked({clicked: '', comp: '', index: -1})}
            color={'red'}
            size={DEFAULT_ICON_SIZE + 10}
          />
        </View>
      );
    }
    return (
      <AntDesign
        style={styles.editIconStyle}
        name="edit"
        onPress={() => setClicked({clicked: value, comp: comp, index})}
        size={DEFAULT_ICON_SIZE}
        color={'#1976D2'}
      />
    );
  };

  return (
    <View style={styles.container}>
      <LabelInputBox
        label="Phone Number"
        type="number-pad"
        userKey=""
        value={phoneNumber}
        onChange={setPhoneNumber}
      />
      <Button
        color={'#1976D2'}
        disabled={pageState === E_PageState.LOADING}
        title="Search"
        onPress={handleSubmit}
      />

      <View style={styles.lineContainer} />

      {users && !keyboardOpen && (
        <View style={styles.infoContainer}>
          <LabelInputBox
            label="Name"
            onChange={() => {}}
            type="decimal-pad"
            userKey="s"
            disabled
            value={users.name}
          />
          <LabelInputBox
            label="DOB"
            onChange={() => {}}
            type="decimal-pad"
            userKey="s"
            disabled
            value={users.dob}
          />
          <View style={styles.editStyles}>
            <View style={styles.editInputStyle}>
              <LabelInputBox
                label="Gamer Tag"
                onChange={e => changeHandler(e)}
                type="decimal-pad"
                userKey="s"
                disabled={clicked.clicked !== 'tag'}
                value={users.gamerTag}
              />
            </View>
            {getIcon('tag', 'tag', -1)}
          </View>
        </View>
      )}

      {users && (
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.bottomScoresContainer}>
          <View style={styles.bottomScoresTopContainer}>
            <Text style={styles.bottomScoresTopContainerText}>
              LAST 5 GAMES PLAYED
            </Text>
          </View>
          <View>
            <View style={styles.bottomScoresHeaderContainer}>
              <Text style={styles.sno}>No</Text>
              <Text style={{...styles.sno, ...styles.playedOn}}>Played On</Text>
              <Text style={{...styles.sno, ...styles.score}}>Score</Text>
            </View>
            <ScrollView style={styles.bottomScoresRowContainer}>
              {users.last5Scores.map((score, i) => {
                if (score.score === 0) {
                  return <></>;
                }
                const val = 'score' + '' + (i + 1);
                return (
                  <View style={styles.rowContainer}>
                    <Text style={{...styles.sno, textDecorationLine: 'none'}}>
                      {i + 1}
                    </Text>
                    <Text
                      style={{
                        ...styles.sno,
                        ...styles.playedOn,
                        textDecorationLine: 'none',
                      }}>
                      {getFormattedDate(score.date)}
                    </Text>
                    {clicked.clicked !== val && (
                      <Text
                        style={{
                          ...styles.sno,
                          ...styles.score,
                          textDecorationLine: 'none',
                        }}>
                        {score.score}
                      </Text>
                    )}
                    {clicked.clicked === val && (
                      <View style={{width: '20%'}}>
                        <TextInput
                          style={styles.textInputStyles}
                          value={score.score.toString()}
                          onChangeText={e => changeHandler(e)}
                        />
                      </View>
                    )}
                    {getIcon(val, 'score', i)}
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  textStyles: {
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
  },
  textInputStyles: {
    borderBottomWidth: 1,
    borderBottomColor: 'black',
    color: 'black',
    fontSize: 18,
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'column',
    gap: 10,
    paddingTop: 40,
  },
  lineContainer: {
    height: 1.5,
    width: '100%',
    marginTop: 30,
    backgroundColor: 'black',
  },
  container: {padding: 10},
  input: {borderWidth: 1, padding: 8, marginVertical: 10},
  userCard: {padding: 15, borderWidth: 1, marginVertical: 5},
  editButton: {
    marginTop: 10,
    width: 200,
    marginLeft: 'auto',
    marginRight: 'auto',
    backgroundColor: 'rgba(24, 144, 255, 1)',
    padding: 5,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  saveStyle: {
    padding: 8,
    backgroundColor: 'rgba(24, 144, 255, 1)',
    borderRadius: 4,
  },
  buttonText: {color: 'white', textAlign: 'center'},
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bottomScoresContainer: {
    flexDirection: 'column',
    gap: 10,
    paddingTop: 30,
  },
  bottomScoresTopContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  bottomScoresTopContainerText: {
    color: 'black',
    fontSize: 19,
    fontWeight: '500',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    width: 300,
    borderRadius: 10,
  },
  bottomScoresHeaderContainer: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    justifyContent: 'center',
  },
  bottomScoresRowContainer: {
    flexDirection: 'column',
    gap: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  sno: {
    width: '10%',
    color: 'black',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  playedOn: {
    width: '40%',
  },
  score: {
    width: '20%',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editStyles: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  editInputStyle: {
    width: '80%',
  },
  editIconStyle: {
    padding: 8,
    borderColor: '#1976D2',
  },
});

export default UserListScreen;
