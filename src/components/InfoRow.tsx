import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../theme/colors';

interface Props {
  icon: string;
  text: string;
}

const InfoRow: React.FC<Props> = ({ icon, text }) => {
  return (
    <View style={styles.row}>
      <MaterialIcons name={icon} size={16} color={COLORS.green} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default InfoRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    borderBottomWidth:1,
    borderBottomColor:'grey',
    paddingBottom:10,
    paddingVertical:8,
    marginHorizontal:4
  },
  text: {
    marginLeft: 6,
    color: COLORS.muted,
    fontSize: 13,
    flex: 1,
  },
});
