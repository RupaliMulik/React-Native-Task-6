import React from 'react';
import { View, ScrollView, StyleSheet ,TouchableOpacity} from 'react-native';
import PassBackground from '../components/PassBackground';
import Header from '../components/Header';
import PassCard from '../components/PassCard';
import ShowLocationButton from '../components/ShowLocationButton';
import { SafeAreaView } from 'react-native-safe-area-context';




const HotelDetailScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <PassBackground />
      <Header />

      <ScrollView>
        <PassCard />
      </ScrollView>

      <View style={styles.bottom}>
         <ShowLocationButton title="Show Location" />
      </View> 

    </SafeAreaView>
  );
};

export default HotelDetailScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0e0d0d',
  },
  bottom: {
    padding: 16,
  },
});
