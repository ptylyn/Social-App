import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Contacts from '../screens/Contacts';
import Profile from '../screens/Profile';
import Favorites from '../screens/Favorites';
import User from '../screens/User';
import Options from '../screens/Options';

import colors from '../utility/colors';
import { Contact } from '../utility/api';

export type RootStackParamList = {
  Contacts: undefined;
  Profile: { contact: Contact };
  Favorites: undefined;
  User: undefined;
  Options: undefined;
};

const getTabBarIcon = (icon: string) => ({ color }: { color: string }) => (
  <Icon name={icon} size={26} color={color} />
);

const Stack = createNativeStackNavigator<RootStackParamList>();

const ContactScreens: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Contacts"
      screenOptions={{
        headerTintColor: 'white',
        headerStyle: { backgroundColor: 'tomato' },
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen name='Contacts' component={Contacts} options={{ title: "Contacts" }} />
      <Stack.Screen
        name='Profile'
        component={Profile}
        options={({ route }) => {
          const { contact } = route.params;
          const { name } = contact;
          return {
            title: name.split(' ')[0],
            headerTintColor: 'white',
            headerStyle: { backgroundColor: colors.blue },
          };
        }}
      />
    </Stack.Navigator>
  );
};

const FavoritesScreens: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Favorites">
      <Stack.Screen name='Favorites' component={Favorites} options={{ title: "Favorites" }} />
      <Stack.Screen name='Profile'component={Profile} options={{ title: "Profile"}} />
    </Stack.Navigator>
  );
};

const UserScreens: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="User">
      <Stack.Screen
        name="User"
        component={User}
        options={({ navigation }) => ({
          headerTitle: "Me",
          headerTintColor: 'white',
          headerStyle: { backgroundColor: colors.blue },
          headerRight: () => (
            <Icon
              name="settings"
              size={24}
              style={{ color: 'white', marginRight: 10 }}
              onPress={() => navigation.navigate('Options')}
            />
          ),
        })}
      />
      <Stack.Screen
        name="Options"
        component={Options}
        options={{ title: "Options" }}
      />
    </Stack.Navigator>
  );
};

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName='ContactScreens'
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: colors.greyLight,
          tabBarInactiveTintColor: colors.greyDark,
          tabBarStyle: { backgroundColor: colors.blue },
        }}
      >
        <Tab.Screen
          name="ContactScreens"
          component={ContactScreens}
          options={{ tabBarIcon: getTabBarIcon('list') }}
        />
        <Tab.Screen
          name="FavoritesScreens"
          component={FavoritesScreens}
          options={{ tabBarIcon: getTabBarIcon('star') }}
        />
        <Tab.Screen
          name="UserScreens"
          component={UserScreens}
          options={{ tabBarIcon: getTabBarIcon('person') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default TabNavigator;
