
import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function AuthScreen() {
  return (
    <View style={{ flex:1, backgroundColor:'#09090b', justifyContent:'center', padding:24 }}>
      <Text style={{ color:'white', fontSize:28, textAlign:'center', marginBottom:24 }}>
        تسجيل الدخول إلى سلو
      </Text>

      <TextInput placeholder="البريد الإلكتروني" placeholderTextColor="#777"
        style={{
          backgroundColor:'#18181b',
          color:'white',
          padding:12,
          borderRadius:12,
          marginBottom:12,
          textAlign:'right'
        }}
      />

      <TextInput placeholder="كلمة المرور" placeholderTextColor="#777" secureTextEntry
        style={{
          backgroundColor:'#18181b',
          color:'white',
          padding:12,
          borderRadius:12,
          marginBottom:20,
          textAlign:'right'
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor:'#7c3aed',
          padding:14,
          borderRadius:12
        }}
      >
        <Text style={{ color:'white', textAlign:'center', fontSize:16 }}>
          دخول
        </Text>
      </TouchableOpacity>
    </View>
  );
}
