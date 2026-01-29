import React from 'react';
import { View, Text, StyleSheet, Touchable, TouchableOpacity } from 'react-native';
import InfoRow from './InfoRow';
import BarcodeSVG from './BarcodeSVG';
import GradientButton from './GradientButton';
import { COLORS } from '../theme/colors';
import LinearGradient from 'react-native-linear-gradient';
import { GREEN_GRADIENT } from '../theme/gradients';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const PassCard: React.FC = () => {
  return (
    
      <View style={styles.card}>
    
    <View style={styles.titleWrap}>
      <Text style={styles.title}>Hyatt Place Pune, Hinjawadi</Text>
      </View>

      <InfoRow
        icon="location-on"
        text="Rajiv Gandhi Infotech Park, Phase 1, Hinjawadi, Pune, MA, 411057, India"
      />

      <InfoRow
        icon="access-time"
        text="Open 24 hours a day, 7 days a week"
      />

        <LinearGradient 
        colors={GREEN_GRADIENT} 
        style={styles.pass} 
        start={{ x: 0.5, y: 0 }}
        end={{ x: 1, y: 1 }}
        >
  
      {/* <View style={styles.pass}> */}

        <View style={styles.passTop}>
     
         {/* <BarcodeSVG /> */}
         <View style={styles.barcodeWrap}>
            <BarcodeSVG />
          </View>
    
        <Text style={styles.passTitle}>Terms & Conditions</Text>
        <Text style={styles.passText}>
          Lorem ipsum dolor sit amet consectetur. Sapien viverra risus eget
          integer mauris.
        </Text>
        <Text style={styles.expiry}>Expired : 01 Nov 2025</Text>
        </View>

        {/* PERFORATION */}
  <View style={styles.perforation}>
    <View style={styles.cutLeft} />
    {/* <View style={styles.dashedLine} /> */}
    <View style={styles.dashedLine}>
  {Array.from({ length: 20 }).map((_, i) => (
    <View key={i} style={styles.dot} />
  ))}
</View>

    <View style={styles.cutRight} />
  </View>

  {/* BOTTOM PASS */}
  <View style={styles.passBottom}>
    <MaterialIcons name="spa" size={28} color="#000" />
  </View>


        </LinearGradient>
       
      {/* </View> */}
        {/* <View style={styles.dash} />
        <View style={styles.cutIcon}>
          <MaterialIcons name="sports-gymnastics" size={28} color="#000" />
        </View> */}
      
      

      <Text style={styles.helper}>
        Please present this pass during your visit to access the hotel gym
        facilities.
      </Text>

      {/* <GradientButton title="Download Pass" /> */}
      <TouchableOpacity style={styles.btn} >
        <Text style={styles.btnText}>Download Pass</Text>
        </TouchableOpacity>
      <GradientButton title="Check In" icon="qr-code-scanner" />
    </View>
  );
};

export default PassCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.darkCard,
    margin: 16,
    borderRadius: 24,
    padding: 16,
    marginHorizontal:20,
  },

  titleWrap: {
    marginHorizontal:-16,
  paddingHorizontal: 16, // matches reference edge
  
},
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
    textAlign:'left',
    paddingLeft: 8,        // 🔑 aligns with InfoRow text
    // marginBottom: 12,
    
  
    // alignContent:'center',
    

  },
  pass: {
    // backgroundColor: '#C9FF8F',
    borderRadius: 10,
    // padding: 16,
    marginVertical: 14,
    marginHorizontal:48,
    // height:280,
    // alignContent:'center',
    alignItems:'center',
    paddingHorizontal:0,
    // overflow:'hidden',
  },

  passTop: {
  alignItems: 'center',
  paddingTop: 10,
  paddingBottom: 8,
},

  barcodeWrap: {
    // width: '100%',
  alignItems: 'center',
  // alignContent:'center',
    marginTop:20,
   
},

  passTitle: {
    marginTop: 16,
    fontWeight: '600',
    // alignItems:'center',
    textAlign:'center',
    fontSize: 16,
  },
  passText: {
    fontSize: 14,
    marginTop: 6,
     textAlign:'center',
     width:'70%',
     lineHeight: 20, 
     maxWidth:220,
    //  paddingHorizontal:16,
  },
  expiry: {
    fontSize: 16,
    fontWeight: '700',
    
    // marginTop: 14,
    // marginBottom:-12,
    
  },

  

//   dash: {
//   width: '100%',
//   borderTopWidth: 1,
//   borderStyle: 'dashed',
//   borderColor: 'rgba(0,0,0,0.3)',
//   marginVertical: 12,
// },

// cutIcon: {
//   alignSelf: 'center',
//   width: 48,
//   height: 48,
//   borderRadius: 24,
//   backgroundColor: '#C9FF8F',
//   alignItems: 'center',
//   justifyContent: 'center',
//   marginTop: -24, // 👈 THIS creates the cut effect
// },

dot: {
  width: 7,
  height: 1,
  backgroundColor: 'rgba(17,16,16,0.7)',
},

  helper: {
    textAlign: 'center',
    color: '#99a167',
    fontSize: 12,
    // marginVertical: 8,
    marginBottom:16,
    fontStyle: 'italic',
    width:'85%',
    alignSelf:'center',
  },
  btn:{
    borderWidth: 1,
    borderColor: '#7CFF5B',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: 'center',
    alignSelf: 'center',
    
    
  },
  btnText:{
    color: '#7CFF5B',
    fontSize: 13,
    fontWeight: '600',
  },
  perforation: {
   flexDirection: 'row',
  alignItems: 'center',
  // backgroundColor: '#C9FF8F',
  // marginHorizontal:0,
  // marginVertical:4,
  marginTop:8,
},
dashedLine: {
  flex: 1,
  // borderTopWidth: 1,
  height: 1,
  flexDirection: 'row',
  justifyContent: 'space-between',
  // borderStyle: 'dashed',
  // borderColor: 'rgba(17, 16, 16, 0.88)',
},
cutLeft: {
  width: 0,
  height: 0,
  borderTopWidth: 8,
  borderBottomWidth: 8,
  borderLeftWidth: 8,
  borderTopColor: 'transparent',
  borderBottomColor: 'transparent',
  borderRightColor: COLORS.darkCard,
},
cutRight: {
  width: 0,
  height: 0,
  borderTopWidth: 8,
  borderBottomWidth: 8,
  borderRightWidth: 8,

  borderTopColor: 'transparent',
  borderBottomColor: 'transparent',
  borderLeftColor: COLORS.darkCard,
},
passBottom: {
  // alignItems: 'center',
  // justifyContent: 'center',
  // paddingVertical: 10,
  height: 56,
  alignItems: 'center',
  justifyContent: 'center',
  paddingBottom:10,
  
},



});
