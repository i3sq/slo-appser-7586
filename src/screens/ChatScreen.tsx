
import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity } from 'react-native';
import MessageItem from '../components/MessageItem';

export default function ChatScreen({ route }: any) {
  const { channel } = route.params;

  const [messages,setMessages] = useState([
    {id:'1', text:'أهلا بك في القناة'},
    {id:'2', text:'مرحبا 👋'}
  ]);

  const [input,setInput] = useState('');

  return (
    <View style={{ flex:1, backgroundColor:'#09090b' }}>

      <View style={{ padding:12, backgroundColor:'#18181b' }}>
        <Text style={{ color:'white', fontSize:18 }}>#{channel}</Text>
      </View>

      <FlatList
        data={messages}
        inverted
        keyExtractor={(i)=>i.id}
        renderItem={({item})=>(
          <MessageItem text={item.text} />
        )}
      />

      <View style={{
        flexDirection:'row-reverse',
        padding:10,
        backgroundColor:'#18181b'
      }}>

        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="اكتب رسالة..."
          placeholderTextColor="#777"
          style={{
            flex:1,
            color:'white',
            textAlign:'right'
          }}
        />

        <TouchableOpacity
          style={{
            backgroundColor:'#10b981',
            padding:10,
            borderRadius:10,
            marginLeft:6
          }}
        >
          <Text style={{ color:'black' }}>إرسال</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
