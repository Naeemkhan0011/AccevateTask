import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Login from './src/screen/Login'
import OtpVerify from './src/screen/OtpVerify'
import Home from './src/screen/Home'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage'

const Stack = createNativeStackNavigator();
const App = (props) => {
  const [token, setToken] = useState(null)


   
  return (
    <NavigationContainer>
   <Stack.Navigator  screenOptions={{
    headerShown: false
   }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="OtpVerify" component={OtpVerify} />
      <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator>
      </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})