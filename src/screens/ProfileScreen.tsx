
import React from 'react';
import { View, Text } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{
      flex:1,
      backgroundColor:'#09090b',
      justifyContent:'center',
      alignItems:'center'
    }}>

      <Text style={{ color:'white', fontSize:22 }}>
        حسابي
      </Text>

      <Text style={{ color:'#777', marginTop:8 }}>
        سيتم تطويره لاحقاً
      </Text>

    </View>
  );
}
