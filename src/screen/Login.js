import { Platform, StyleSheet, Dimensions, Text, View, StatusBar, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({navigation}) => {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');


    useEffect(() => {
    getToken();
  }, [])

  // function call
  
 


  const getToken = async () => {
    const token = await AsyncStorage.getItem('token');
    if(token !== null){
      navigation.navigate('Home');
      console.log('token found, navigating to Home');
    }else{
      console.log('no token found, staying on Login');
    }
    // setToken(token)
    console.log('token', token);
  }


   const  handleLogin = () => {
        if(userId.trim() == '' || password == undefined) {
            alert('Please enter correct userId');
            return;
        }
        if(password == '' || password == undefined) {
            alert('Please enter correct password');
            return;
        }


        const payload = {
            userid: userId,
            password: password,
        };

        console.log('payload', payload);
        
        axios.post('https://aapsuj.accevate.co/flutter-api/login.php', payload)
            .then(response => {
                console.log('Login successful:', response.data);
                if(response.data.status == false) {
                    alert('Invalid credentials, please try again.');
                    return;
                }else {
                     navigation.navigate('OtpVerify');
                }
               
            })
            .catch(error => {
                
                console.error('Login error:', error);
            });
    };

    return (

        <View style={{
            flex: 1,
            height: Dimensions.get('window').height,
        }}>
            <StatusBar
                barStyle={'dark-content'}
                backgroundColor={'white'}
            />

            <View style={{
                marginTop: 60,
                marginHorizontal: 20,
            }}>
                <Image
                    source={require('../assets/images/logo.png')}
                    style={{
                        height: 70,
                        width: 200,
                        alignSelf: 'center',
                        resizeMode: 'contain'
                    }}
                />
                <Text style={{
                    fontSize: 24,
                    fontWeight: '600',
                    textAlign: 'center',
                    marginTop: 50,
                }}>Login</Text>


                <View style={{
                    height: 54,
                    borderWidth: 1,
                    borderColor: 'gray',
                    marginTop: 40,
                    justifyContent: 'center',
                    paddingHorizontal: 10,
                    borderRadius: 8,
                }}>
                    <TextInput
                    style={{
                        width: '100%',
                        fontSize: 16,
                        color: 'black',
                    }}
                        placeholder='Please Enter userId '
                        placeholderTextColor={'black'}
                        onChangeText={(val) => {
                            setUserId(val)
                        }}
                        keyboardType='default'
                        value={userId}
                    />
                </View>

                <View style={{
                    height: 54,
                    borderWidth: 1,
                    borderColor: 'gray',
                    marginTop: 30,
                    justifyContent: 'center',
                    paddingHorizontal: 10,
                    borderRadius: 8,
                }}>
                    <TextInput
                     style={{
                        width: '100%',
                        fontSize: 16,
                        color: 'black',
                    }}
                        placeholder='Please Enter Password '
                        placeholderTextColor={'black'}
                        onChangeText={(val) => {
                            setPassword(val)
                        }}
                        keyboardType='default'
                        value={password}
                    />
                </View>


                <TouchableOpacity style={{
                    height: 54,
                    backgroundColor: 'blue',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 40,
                    borderRadius: 8,
                }} onPress={() => {
                    handleLogin()
                }}>
                    <Text style={{
                        color: 'white',
                        fontSize: 16,
                        fontWeight: '600'
                    }}>Login</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({})