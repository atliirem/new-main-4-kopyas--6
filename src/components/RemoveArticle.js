import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { Alert } from "react-native";
import { removeArticle, getArticlesByAuthorThunk } from "../../api";
export const useRemoveArticle = (slug, onSuccess) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const user = useSelector((state) => state.auth.user);
 

  
  const remove = () => {
    if (!slug) return;

    Alert.alert(
      "Dikkat!",
      "Bu makaleyi silmek istediğinizden emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Sil",
          style: "destructive",
          onPress: async () => {
            try {
              await dispatch(removeArticle({ slug })).unwrap();

             
              if (user?.username) {
                await dispatch(getArticlesByAuthorThunk(user.username)).unwrap();
              }

              if (onSuccess) onSuccess();

              Alert.alert("Başarılı", "Makale silindi!", [
                {
                  text: "Tamam",
                  onPress: () => navigation.reset({
                    index: 0,
                    routes: [{ name: "Profile" }],
                  }),
                },
              ]);
            } catch (err) {
              Alert.alert("Hata", err.message || "Makale silinemedi!");
            }
          },
        },
      ]
    );
  };

  return remove;
};
