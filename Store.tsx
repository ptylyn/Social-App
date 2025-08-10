import { createSlice, configureStore, PayloadAction } from '@reduxjs/toolkit';
import { Contact } from './utility/api';

type ContactsState = {
  contacts: Contact[];
  loading: boolean;
  error: boolean;
};

const initialState: ContactsState = {
  contacts: [],
  loading: false,
  error: false,
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    fetchContactsLoading: (state) => {
      state.loading = true;
      state.error = false;
    },
    fetchContactsSuccess: (state, action: PayloadAction<Contact[]>) => {
      state.contacts = action.payload;
      state.loading = false;
      state.error = false;
    },
    fetchContactsError: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const {
  fetchContactsLoading,
  fetchContactsSuccess,
  fetchContactsError,
} = contactsSlice.actions;

const store = configureStore({
  reducer: {
    contacts: contactsSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
