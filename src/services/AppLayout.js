import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUserFromStorage } from './redux/slices/authSlice';
import { AuthService } from './services/AuthService';
import { ActivityIndicator, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';


const AppLayout=({ children })=> {
  const dispatch = useDispatch();
  const navigation= useNavigation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const logouut = async () => {
      const user = await AuthService.getUser();
      if (user) {
        dispatch(setUserFromStorage(user));
        navigation.navigate('tabs'); 
      } else {
        navigation.navigate('auth/signUp'); 
      }
      setLoading(false);
    };

    logouut();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return children;
}

export default AppLayout;
