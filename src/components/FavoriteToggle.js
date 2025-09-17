import { useDispatch, useSelector } from "react-redux";
import { Alert } from "react-native";
import { addFavorite, removeFavorite, getArticleBySlug, getAllArticlesByFavorite } from "../../api";

export const useFavoriteToggle = (article, slug) => {
  const dispatch = useDispatch();
  const username = useSelector((state) => state.profile?.user?.username);

  const toggleFavorite = async () => {
    if (!article || !slug || !username) return;

    try {
      const action = article.favorited ? removeFavorite : addFavorite;
      await dispatch(action({ slug })).unwrap();
      dispatch(getArticleBySlug(slug));
      dispatch(getAllArticlesByFavorite(username));
    } catch (err) {
      Alert.alert("Hata", "Favori işlemi başarısız!");
      console.error(err);
    }
  };

  return toggleFavorite;
};
