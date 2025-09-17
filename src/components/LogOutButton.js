import React from 'react';
import { TouchableOpacity, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { AuthService } from '../services/AuthService';
import { logout } from '../redux/Slice/AuthSlice';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const LogoutButton=()=> {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      dispatch(logout());
      
      navigation.goBack();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        { text: "Çıkış Yap", style: "destructive", onPress: handleLogout },
      ]
    );
  };

  return (
    <TouchableOpacity onPress={confirmLogout}>
      <Ionicons name='log-out-outline' size={29} />
    </TouchableOpacity>
  );
}

export default LogoutButton;