
import React from 'react';
import { View, Text, FlatList, Image } from 'react-native';

const posts = [
  {id:'1', user:'أحمد', text:'أول منشور في سلو'},
  {id:'2', user:'محمد', text:'تطبيق جميل 🔥'}
];

export default function FeedScreen() {
  return (
    <View style={{ flex:1, backgroundColor:'#09090b', padding:12 }}>

      <FlatList
        data={posts}
        keyExtractor={(i)=>i.id}
        renderItem={({item})=>(
          <View style={{
            backgroundColor:'#18181b',
            borderRadius:16,
            padding:14,
            marginBottom:12
          }}>

            <Text style={{ color:'#10b981', marginBottom:6 }}>
              {item.user}
            </Text>

            <Text style={{ color:'white', textAlign:'right' }}>
              {item.text}
            </Text>

          </View>
        )}
      />

    </View>
  );
}
