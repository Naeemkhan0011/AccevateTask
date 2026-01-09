import { Platform, StyleSheet, Dimensions, Text, View, StatusBar, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useRef, useState } from 'react'
import OTPTextInput from 'react-native-otp-textinput';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';


const OtpVerify = ({ navigation }) => {
    const [otpvalue, setValue] = useState('');
    const otpInput = useRef(null);

    


    // api call
    const handleOtpVerify = () => {
        if (otpvalue?.length < 6) {
            return;
        }


        const payload = {
            userid: '1',
            otp: otpvalue,
        };

        console.log('payload', payload);

        axios.post('https://aapsuj.accevate.co/flutter-api/verify_otp.php', payload)
            .then(async response => {
                console.log('Verify successful:', response?.data);
                if(response?.data?.status == false){
                    alert('Invalid OTP');
                }else {
                     await AsyncStorage.setItem('token', response?.data?.token);
                navigation.replace('Home');
                }
               
            })
            .catch(error => {

                console.error('Otp error:', error);
            });
    };

    return (
        <View style={{
            flex: 1,
            backgroundColor: 'white',
            height: Dimensions.get('window').height,
        }}>
            <StatusBar
                barStyle={'dark-content'}
                backgroundColor={'white'}
            />

            <TouchableOpacity style={{
                marginTop: 40,
                marginHorizontal: 20,
            }} onPress={() => {
                navigation.goBack()
            }}>
                <Image
                    source={require('../assets/images/back.png')}
                    style={{
                        height: 20,
                        width: 20,
                        resizeMode: 'contain'
                    }}
                />
            </TouchableOpacity>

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
                }}>Otp Verify</Text>


                <View style={styles.Otp_Css}>
                    <OTPTextInput
                        ref={otpInput}
                        autoFocus={true}
                        inputCount={6}
                        defaultValue={otpvalue}
                        handleTextChange={value => {
                            setValue(value);
                        }}
                        tintColor={'grey'}
                        offTintColor={'brown'}
                        textInputStyle={styles.Otpinput}
                        containerStyle={styles.containerStyle}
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
                    handleOtpVerify()
                }}>
                    <Text style={{
                        color: 'white',
                        fontSize: 16,
                        fontWeight: '600'
                    }}>Verify</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default OtpVerify

const styles = StyleSheet.create({
    Otp_Css: {
        marginVertical: 30,
    },
    Otpinput: {
        height: 56,
        backgroundColor: 'white',
        lineHeight: 24,
        fontSize: 18,
        borderRadius: 8,
        width: '13%',
        color: 'black',
        borderWidth: 1,
        borderColor: 'grey',
    },
    containerStyle: {
        height: 56,
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 16,
    },
})