import React from "react";
import { TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const ShowAlert = ({ slug }) => {
  const navigation = useNavigation();

  if (!slug) return null;

  const handlePress = () => {
    Alert.alert(
      "Düzenle",
      "Düzenlemek istediğinize emin misiniz?",
      [
        {
          text: "İptal",
          style: "cancel",
        },
        {
          text: "Evet",
          onPress: () => {
            navigation.navigate("EditArticleScreen", { slug });
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Ionicons name="pencil" size={20} color="black" />
    </TouchableOpacity>
  );
};

export default ShowAlert;
