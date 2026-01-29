import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { GREEN_GRADIENT } from '../theme/gradients';

interface Props {
  title: string;
  icon?: string;
}

const GradientButton: React.FC<Props> = ({ title, icon }) => {
  return (
    <TouchableOpacity>
      <LinearGradient 
      colors={GREEN_GRADIENT} 
      style={styles.btn}
      start={{ x: 0.2, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {icon && <MaterialIcons name={icon} size={18} color="#000" />}
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default GradientButton;

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 25,
    borderRadius: 22,
    marginVertical: 6,
    alignSelf:'center',
    paddingHorizontal:6,
    marginTop:16,
  },
  text: {
    marginLeft: 6,
    fontWeight: '600',
    color: '#000',
  },
});
