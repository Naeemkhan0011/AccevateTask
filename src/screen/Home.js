import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Home = ({ navigation }) => {
  const [token, setToken] = useState('');
  const [data, setData] = useState({});
const [refreshing, setRefreshing] = useState(false);


  console.log('dash data', data);
  

  useEffect(() => {
    getToken();
  }, [])

  // function call

   const onRefresh = React.useCallback(() => {
    setRefreshing(true);
     getToken();
    
    setTimeout(() => setRefreshing(false), 2000); 
  }, []);


   const deleteToken = async () => {
    await AsyncStorage.removeItem('token');
    navigation.replace('Login');
    console.log('token deleted');
  }

  const getToken =  async() => {
    const token = await AsyncStorage.getItem('token');
     callDeshboardApi((token));
    setToken(token)
    console.log('token ref', token);
  }

 

  // api call
  const callDeshboardApi = (token) => {
    console.log('token header',token);
    
    axios.get('https://aapsuj.accevate.co/flutter-api/dashboard.php', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(response => {
        setData(response.data);
        console.log('Dashboard successful:', response.data);
      })
      .catch(error => {
        console.error('Dashboard error:', error);
      });
  }

 
  return (
    <View style={{
      flex: 1,
      backgroundColor: data?.dashboard?.color?.dynamic_color || 'white',
      height: Dimensions.get('window').height,
    }}>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor={'white'}
      />
      <ScrollView 
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
      paddingBottom={25}
      >
      <View style={{
        marginHorizontal:20,
        marginTop: Platform.OS === 'android' ? 35 : 45,
      }}>
        <View style={{
          flexDirection:'row',
          justifyContent:'space-between',
          alignItems:'center',
        }}>
        <Text style={{
        fontSize: 26,
        fontWeight: '600',
        color:  'black',
        }}>{`Hello, ${data?.user?.name || 'User'}`}</Text>
        <TouchableOpacity onPress={() => {
          deleteToken()
        }}>
        <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color:  'black',
        }}>{`Logout`}</Text>
        </TouchableOpacity>
        </View>


      <View style={{
        marginTop: 30,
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
         </View>

        
         <View style={{
          marginTop:35,
          flexDirection:'row',
          justifyContent:'space-between',
          alignItems:'center'
         }}>
          <View style={{
            paddingVertical:30,
            width:'48%',
            alignItems:'center',
            borderWidth:1,
            borderColor:'gray',
            borderRadius:10,
          }}>
            <Image 
            source={require('../assets/images/man.png')}
            style={{
              height:80,
              width:80,
              resizeMode:'contain',
            }}
            />
            <Text style={{
              fontSize:16,
              fontWeight:'500',
              marginTop:10,
            }}>{`Boys: ${data?.dashboard?.student?.Boy}`}</Text>
          </View>
           <View style={{
            paddingVertical:30,
            width:'48%',
            alignItems:'center',
            borderWidth:1,
            borderColor:'gray',
            borderRadius:10,
          }}>
            <Image 
            source={require('../assets/images/woman.png')}
            style={{
              height:80,
              width:80,
              resizeMode:'contain',
            }}
            />
            <Text style={{
              fontSize:16,
              fontWeight:'500',
              marginTop:10,
            }}>{`Boys: ${data?.dashboard?.student?.Boy}`}</Text>
          </View>
         </View>

          <View style={{
          marginTop:20,
         }}>
         {data?.dashboard?.carousel?.map((item, index) => (
          <Image
            key={index}
            source={{ uri: item }}
            style={{
              height: 200,
              width: '100%',
              borderRadius: 12,
              resizeMode: 'cover',
              marginTop: index === 0 ? 0 : 20,
            }}
          />
        ))}
         </View>

         <View style={{
          paddingHorizontal:20,
          paddingVertical:20,
          borderRadius:10,
          marginTop:20,
          borderWidth:1,
          borderColor:'grey',
         }}>
          <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
          }}>
          <Text style={{
            fontSize:18,
            fontWeight:'600',
          }}>{`Total Amount: `}</Text>
          <Text style={{
            fontSize:14,
            fontWeight:'400',
            marginTop:10,
            marginHorizontal:10,
          }}>{`₹${data?.dashboard?.amount?.Total}`}</Text>
          </View>
          <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
          }}>
          <Text style={{
            fontSize:18,
            fontWeight:'600',
          }}>{`Paid Amount: `}</Text>
          <Text style={{
            fontSize:14,
            fontWeight:'400',
            marginTop:10,
            marginHorizontal:10,
          }}>{`₹${data?.dashboard?.amount?.Paid}`}</Text>
          </View>
          <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
          }}>
          <Text style={{
            fontSize:18,
            fontWeight:'600',
          }}>{`Due Amount: `}</Text>
          <Text style={{
            fontSize:14,
            fontWeight:'400',
            marginTop:10,
            marginHorizontal:10,
          }}>{`₹${data?.dashboard?.amount?.due}`}</Text>
          </View>
         </View>
      </View>
      </ScrollView>


    </View>
  )
}

export default Home

const styles = StyleSheet.create({})