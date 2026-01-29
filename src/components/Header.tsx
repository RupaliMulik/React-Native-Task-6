import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../theme/colors';

const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back}>
        <MaterialIcons name="arrow-back" size={22} color={COLORS.white} />
      </TouchableOpacity>

      <Text style={styles.title}>Hotel Detail</Text>
      <View style={{ width: 40 }} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:'#0e0d0d',
    marginBottom:12,
    // position:'absolute',
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(37, 35, 35, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:8,
   
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom:8,
  },
});
