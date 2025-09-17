import { Alert, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getAllArticlesByFavorite, removeFavorite } from "../../api";
import { Ionicons } from "@expo/vector-icons";

export const FavoriteAlert = ({ slug }) => {
  const dispatch = useDispatch();
  const username = useSelector(state => state.profile?.user?.username); 

  const showAlertRemoveFavorite = () => {
    Alert.alert(
      "Favorilerden Kaldır",
      "Bu makaleyi kaldırmak istediğinize emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Kaldır",
          style: "destructive",
          onPress: async () => {
            try {
              await dispatch(removeFavorite({ slug })).unwrap();
              if (username) {
                dispatch(getAllArticlesByFavorite(username));
              }
            } catch (err) {
              Alert.alert("Hata", "Favoriden kaldırma işlemi başarısız!");
              console.error(err);
            }
          },
        },
      ]
    );
  };

  return (
    <TouchableOpacity onPress={showAlertRemoveFavorite}>
      <Ionicons name="remove-circle-outline" size={22} color="black" />
    </TouchableOpacity>
  );
};
