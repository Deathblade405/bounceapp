import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Alert,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { PATH_LOCO } from '../../api/url_config';

interface User {
  userId: string;
  name: string;
  userName: string;
}

const UserSections = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [time, setTime] = useState({
    minutes: '',
    seconds: '',
    milliseconds: '',
  });
  const [loading, setLoading] = useState(false);

  const fetchUsers = () => {
    setLoading(true);
    fetch(`${PATH_LOCO}/getUsers`)
      .then(response => response.json())
      .then(data => {
        setAllUsers(data.data);
        setFilteredUsers(data.data);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
        Alert.alert('Error', 'Failed to load users.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    setFilteredUsers(
      text === ''
        ? allUsers
        : allUsers.filter(user =>
            user.name.toLowerCase().includes(text.toLowerCase()),
          ),
    );
  };

  const openModal = (user: User) => {
    setSelectedUser(user);
    setTime({minutes: '', seconds: '', milliseconds: ''});
    setModalVisible(true);
  };

  const isValidTime = () => {
    const min = Number(time.minutes);
    const sec = Number(time.seconds);
    const ms = Number(time.milliseconds);

    return (
      !isNaN(min) &&
      !isNaN(sec) &&
      !isNaN(ms) &&
      min >= 0 &&
      min <= 9 &&
      sec >= 0 &&
      sec <= 59 &&
      ms >= 0 &&
      ms <= 999
    );
  };

  const submitScore = () => {
    if (!selectedUser || !isValidTime()) return;

    fetch(`${PATH_LOCO}/addData`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: selectedUser.userId,
        minutes: Number(time.minutes),
        seconds: Number(time.seconds),
        milliseconds: Number(time.milliseconds),
      }),
    })
      .then(response => response.json())
      .then(() => {
        Alert.alert('Success', 'Time added successfully!');
        setModalVisible(false);
        setTime({minutes: '', seconds: '', milliseconds: ''});
        fetchUsers(); // Refresh the leaderboard after score submission
      })
      .catch(error => {
        console.error('Error adding time:', error);
        Alert.alert('Error', 'Failed to add time.');
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Upcoming Users</Text>
        <TextInput
          style={styles.searchBar}
          placeholder="Search users..."
          value={searchQuery}
          onChangeText={handleSearch}
          keyboardType="default"
        />
        <TouchableOpacity style={styles.reloadButton} onPress={fetchUsers}>
          <Text style={styles.reloadButtonText}>Reload</Text>
        </TouchableOpacity>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#4CAF50"
            style={styles.loadingIndicator}
          />
        ) : (
          <ScrollView style={styles.listContainer}>
            {filteredUsers.length === 0 ? (
              <Text style={styles.noDataText}>No users available.</Text>
            ) : (
              filteredUsers.map((user, index) => (
                <View key={index} style={styles.listItemContainer}>
                  <Text style={styles.userName}>{user.userName}</Text>
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => openModal(user)}>
                    <Text style={styles.addButtonText}>Add Time</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </ScrollView>
        )}
      </View>
      <Modal transparent visible={modalVisible} animationType="fade">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Add Time</Text>
              <Text style={styles.modalUser}>{selectedUser?.name}</Text>
              <View style={styles.timeInputContainer}>
                <TextInput
                  style={[styles.input, styles.timeInput]}
                  placeholder="MM"
                  value={time.minutes}
                  onChangeText={text => setTime({...time, minutes: text})}
                  keyboardType="numeric"
                  maxLength={1}
                />
                <Text style={styles.timeSeparator}>:</Text>
                <TextInput
                  style={[styles.input, styles.timeInput]}
                  placeholder="SS"
                  value={time.seconds}
                  onChangeText={text => setTime({...time, seconds: text})}
                  keyboardType="numeric"
                  maxLength={2}
                />
                <Text style={styles.timeSeparator}>.</Text>
                <TextInput
                  style={[styles.input, styles.timeInput]}
                  placeholder="MS"
                  value={time.milliseconds}
                  onChangeText={text => setTime({...time, milliseconds: text})}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    !isValidTime() && styles.disabledButton,
                  ]}
                  onPress={() => {
                    Keyboard.dismiss();
                    submitScore();
                  }}
                  disabled={!isValidTime()}>
                  <Text style={styles.submitButtonText}>Submit</Text>
                </TouchableOpacity>
              </View>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sectionContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
    textAlign: 'center',
  },
  searchBar: {
    backgroundColor: '#ecf0f1',
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 12,
  },
  listContainer: {
    flex: 1,
  },
  listItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 10,
  },
  userName: {
    flex: 1,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
  },
  loadingIndicator: {
    marginVertical: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalUser: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    width: '100%',
    padding: 10,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
  timeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 15,
  },
  timeInput: {
    width: 60,
    marginHorizontal: 5,
  },
  timeSeparator: {
    fontSize: 16,
    marginHorizontal: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    backgroundColor: '#d9534f',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#5cb85c',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
  },
  noDataText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
    marginTop: 20,
  },
  reloadButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  reloadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default UserSections;
