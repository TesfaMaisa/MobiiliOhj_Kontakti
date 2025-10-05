import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, FlatList } from 'react-native';
import * as Contacts from 'expo-contacts';
import { useEffect, useState } from 'react';

export default function App() {

  const [contact, setContact] = useState({});

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync(
        { fields: [Contacts.Fields.PhoneNumbers] }
      );

      if (data.length > 0) {
        setContact(data)
        console.log(data[0].phoneNumbers[0].number)
      }
      else {
        Alert.alert("Warning", "No contacts found.");
      }
    }
  }

  // useEffect(() => {
  //   getContacts()
  // }, [])

  const deleteContacts = () => {
    setContact({})
  }


  return (
    <View style={styles.container}>
      <FlatList
        data={contact}
        keyExtractor={item => item.id}
        renderItem={({ item }) =>
          <View style={{ marginTop: 50 }}>
            <Text>
              {item.name ? item.name : 'Ei määritetty'}</Text>
            <Text>{item.phoneNumbers && item.phoneNumbers[0].number
              ? item.phoneNumbers[0].number
              : 'Ei numeroa'}</Text>
          </View>
        }
      />
      <Button title="Get Contact" onPress={getContacts} />
      <Button title="Delete Contacts" onPress={deleteContacts} />
      <StatusBar style="auto" />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
