import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { fetchContacts } from '../utility/api';
import ContactListItem from '../components/ContactListItem';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../routes/Route';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../Store';
import {
  fetchContactsLoading,
  fetchContactsSuccess,
  fetchContactsError
} from '../Store';

type ContactsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Contacts'>;
};

const keyExtractor = (item: { phone: string }) => item.phone;

const Contacts = ({ navigation }: ContactsScreenProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { contacts, loading, error } = useSelector((state: RootState) => state.contacts);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        dispatch(fetchContactsLoading());
        const data = await fetchContacts();
        dispatch(fetchContactsSuccess(data));
      } catch (e) {
        console.log(e);
        dispatch(fetchContactsError());
      }
    };

    loadContacts();
  }, [dispatch]);

  const contactsSorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

  const renderContact = ({ item }: { item: any }) => {
    const { name, avatar, phone } = item;
    return (
      <ContactListItem
        name={name}
        avatar={avatar}
        phone={phone}
        onPress={() => navigation.navigate('Profile', { contact: item })}
      />
    );
  };

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator color="blue" size="large" />}
      {error && <Text>Error...</Text>}
      {!loading && !error && (
        <FlatList
          data={contactsSorted}
          keyExtractor={keyExtractor}
          renderItem={renderContact}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    justifyContent: 'center',
    flex: 1,
  },
});

export default Contacts;
