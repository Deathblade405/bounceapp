import {SafeAreaView, StyleSheet, View, Text, TextInput} from 'react-native';
import React, {useState, useEffect} from 'react';
import {t_user} from '../../../../types/user';

const inputs = [
  {label: 'Name', key: 'name', type: 'default', placeholder: 'Enter your name'},
  {label: 'DOB', key: 'dob', type: 'default', placeholder: 'DD-MM-YYYY'},
  {
    label: 'Gamer Tag',
    key: 'gamerTag',
    type: 'default',
    placeholder: 'Enter gamer tag',
  },
  {
    label: 'Phone Number',
    key: 'phoneNumber',
    type: 'number-pad',
    placeholder: 'Enter phone number',
  },
];

interface UserInfoProps {
  user: t_user;
  userInfoHandler: (newValue: string, key: string) => void;
}

const formatDate = (input: string) => {
  let cleaned = input.replace(/[^0-9]/g, ''); // Remove non-numeric chars
  if (cleaned.length > 2)
    cleaned = cleaned.slice(0, 2) + '-' + cleaned.slice(2);
  if (cleaned.length > 5)
    cleaned = cleaned.slice(0, 5) + '-' + cleaned.slice(5, 9);

  // Ensure month is not greater than 12
  const parts = cleaned.split('-');
  if (parts.length > 1 && parseInt(parts[1], 10) > 12) {
    cleaned = parts[0] + '-12' + (parts[2] ? '-' + parts[2] : '');
  }

  return cleaned.slice(0, 10);
};

const UserInfo = (props: UserInfoProps) => {
  const [dob, setDob] = useState(props.user.dob || '');
  const [errors, setErrors] = useState<{[key: string]: boolean}>({});

  useEffect(() => {
    // Reset local DOB state if all user fields are empty
    const allFieldsEmpty = inputs.every(
      input => !props.user[input.key as keyof t_user],
    );

    if (allFieldsEmpty) {
      setDob('');
    }
  }, [props.user]);

  const validateInput = (key: string, value: string) => {
    if (!value.trim()) return true; // Empty field

    if (key === 'dob') return !/^\d{2}-\d{2}-\d{4}$/.test(value); // Invalid DOB format
    if (key === 'phoneNumber') return !/^\d{10}$/.test(value); // Invalid phone number

    return false; // No error
  };

  const handleInputChange = (text: string, key: string) => {
    let formattedText = text;
    if (key === 'dob') {
      formattedText = formatDate(text);
      setDob(formattedText);
    }

    const hasError = validateInput(key, formattedText);
    setErrors(prevErrors => ({...prevErrors, [key]: hasError}));

    props.userInfoHandler(formattedText, key);
  };

  return (
    <SafeAreaView style={styles.userInfoContainer}>
      {inputs.map((input, i) => {
        const value =
          input.key === 'dob'
            ? dob
            : props.user[input.key as keyof t_user] || '';
        const isError = errors[input.key] || false;

        return (
          <View key={i} style={styles.inputContainer}>
            <Text style={styles.label}>{input.label}</Text>
            <TextInput
              style={[
                styles.input,
                isError ? styles.errorInput : styles.validInput,
              ]}
              value={value}
              onChangeText={text => handleInputChange(text, input.key)}
              placeholder={input.placeholder}
              placeholderTextColor="#999"
              keyboardType={input.type === 'number-pad' ? 'numeric' : 'default'}
            />
          </View>
        );
      })}
    </SafeAreaView>
  );
};

export default UserInfo;

const styles = StyleSheet.create({
  userInfoContainer: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  input: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  validInput: {
    borderColor: '#007BFF', // Blue for valid input
    color: '#000',
  },
  errorInput: {
    borderColor: '#FF0000', // Red for errors
    color: '#000',
  },
});
