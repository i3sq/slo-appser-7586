
import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

const channels = ['عام', 'دردشة', 'ألعاب', 'إعلانات'];

export default function ServersScreen({ navigation }: any) {
  return (
    <View style={{ flex:1, backgroundColor:'#09090b', padding:16 }}>

      <Text style={{ color:'white', fontSize:22, marginBottom:12 }}>
        القنوات
      </Text>

      <FlatList
        data={channels}
        keyExtractor={(i)=>i}
        renderItem={({item})=>(
          <TouchableOpacity
            onPress={()=>navigation.navigate('Chat',{channel:item})}
            style={{
              backgroundColor:'#18181b',
              padding:14,
              borderRadius:12,
              marginBottom:10
            }}
          >
            <Text style={{ color:'white', textAlign:'right' }}>
              # {item}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
