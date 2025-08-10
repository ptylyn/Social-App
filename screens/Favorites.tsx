import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { fetchContacts } from '../utility/api';
import ContactThumbnail from '../components/ContactThumbnail';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../routes/Route';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../Store';
import {
  fetchContactsLoading,
  fetchContactsSuccess,
  fetchContactsError
} from '../Store';

type FavoritesScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Contacts'>;
};

const keyExtractor = (item: { phone: string }) => item.phone;

const Favorites = ({ navigation }: FavoritesScreenProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { contacts, loading, error } = useSelector((state: RootState) => state.contacts);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        dispatch(fetchContactsLoading());
        const data = await fetchContacts();
        dispatch(fetchContactsSuccess(data));
      } catch (e) {
        console.error(e);
        dispatch(fetchContactsError());
      }
    };

    loadContacts();
  }, [dispatch]);

  const favorites = contacts.filter(contact => contact.favorite);

  const renderFavoriteThumbnail = ({ item }: { item: any }) => {
    const { avatar } = item;
    return (
      <ContactThumbnail
        avatar={avatar}
        onPress={() => navigation.navigate('Profile', { contact: item })}
      />
    );
  };

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" />}
      {error && <Text>Error...</Text>}
      {!loading && !error && (
        <FlatList
          data={favorites}
          keyExtractor={keyExtractor}
          numColumns={3}
          contentContainerStyle={styles.list}
          renderItem={renderFavoriteThumbnail}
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
  list: {
    alignItems: 'center',
  },
});

export default Favorites;
