
import React from 'react';
import { View, Text } from 'react-native';

export default function MessageItem({ text }: { text:string }) {
  return (
    <View style={{
      backgroundColor:'#18181b',
      padding:10,
      margin:6,
      borderRadius:12,
      alignSelf:'flex-end',
      maxWidth:'80%'
    }}>

      <Text style={{ color:'white', textAlign:'right' }}>
        {text}
      </Text>

    </View>
  );
}
