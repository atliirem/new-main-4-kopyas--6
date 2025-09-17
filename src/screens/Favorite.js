// src/screens/FavoriteArticles.jsx
import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getAllArticlesByFavorite, removeFavorite } from "../../api";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";


const FavoriteArticles=()=> {
  const navigation= useNavigation()
  const dispatch = useDispatch();
  const username = useSelector((s) => s.profile?.user?.username);
  const favorites = useSelector((s) => s.favorite?.data) || [];
  const isLoading = useSelector((s) => s.favorite?.isLoading);
 

  useEffect(() => {
    if (username) {
      dispatch(getAllArticlesByFavorite(username));
    }
  }, [dispatch, username]);

  const onRemove = (slug) => {
    dispatch(removeFavorite({ slug }))
      .unwrap()
      .then(() => {
        dispatch(getAllArticlesByFavorite(username));
      });
  };

  const renderItem = ({ item }) => (

    <View style={styles.row}>
      
      <View style={{ flex: 1 }}>
        <TouchableOpacity onPress={()=> navigation.navigate('ArticlePage',{slug: item.slug})}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        {item?.author?.username && (
          <Text style={styles.author}>@{item.author.username}</Text>
        )}
        </TouchableOpacity>
      </View>
      

     <TouchableOpacity onPress={() => onRemove(item.slug)}>
        <Ionicons name="remove-circle-outline" size={22} color= "black" />
      </TouchableOpacity> 
    </View>
  );

  return (
    <View 
    style={styles.container}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', margin: 10,}}>
      <Text style={styles.header}>Your Library</Text>
      <TouchableOpacity onPress={()=> navigation.navigate('CreateArticle')}
      style={styles.newbutton}>
        <Text>New Article</Text>
      </TouchableOpacity>
      </View>

      {isLoading ? (
        <Text style={styles.info}>Yükleniyor...</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.slug}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.info}>Favori yazınız yok.</Text>}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </View>
  );
}
export default FavoriteArticles;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 30, justifyContent: 'center',  },
  header: {
    textAlign: "baseline",
    fontSize: 35,
    fontWeight: "700",

   
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 20,
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    gap: 8,
  },
  title: { fontSize: 20, fontWeight: "600",  margin: 5,},
  author: { color: "#666", marginTop: 2, fontSize: 17 },
  info: { textAlign: "center", color: "#777", marginTop: 100 },
  newbutton:{
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'grey',
    width: 90,
    height: 40,
    borderRadius:20,
    backgroundColor: 'rgba(59, 189, 68, 1)8'
  }
});
