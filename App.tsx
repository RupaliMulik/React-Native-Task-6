import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HotelDetailScreen from './src/screens/HotelDetailScreen';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="transparent"
        translucent={true} />
      <HotelDetailScreen />
    </SafeAreaProvider>
  );
};

export default App;
