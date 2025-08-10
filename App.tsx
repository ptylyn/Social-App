import React from 'react';
import StackNavigator from './routes/Route';
import { Provider } from 'react-redux';
import Store from './Store';

const App = () => {
  return (  
    <Provider store={Store}>
      <StackNavigator />
    </Provider>
  );
}

export default App;
