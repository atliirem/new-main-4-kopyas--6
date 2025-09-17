import React from "react";
import { Alert, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavoriteToggle } from "./FavoriteToggle";

const AddFavoriteAlert = ({ article, slug }) => {
  const toggleFavorite = useFavoriteToggle(article, slug);

  const showAlert = () => {
    Alert.alert(
      article.favorited ? "Favoriden Kaldır" : "Favorilere Ekle",
      article.favorited
        ? "Bu makaleyi favorilerinizden kaldırmak istediğinize emin misiniz?"
        : "Bu makaleyi favorilerinize eklemek istediğinize emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        { text: article.favorited ? "Kaldır" : "Ekle", onPress: toggleFavorite },
      ]
    );
  };

  return (
    <TouchableOpacity onPress={showAlert}>
      <Ionicons
        name={article.favorited ? "heart" : "heart-outline"}
        size={24}
        color={article.favorited ? "crimson" : "#444"}
      />
    </TouchableOpacity>
  );
};

export default AddFavoriteAlert;
