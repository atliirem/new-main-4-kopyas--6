import React, { useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
 
  TextInput,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { getAllArticles } from "../../api";
import Ionicons from "@expo/vector-icons/Ionicons";
import { onShare } from "../components/ShareExample";
import { Image } from "react-native";
import { SafeAreaView } from "react-native";


const HomePage = () => {
  const dispatch = useDispatch();
  const {
    list: articles,
    loading,
    error,
  } = useSelector((state) => state.articles);


  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      dispatch(getAllArticles());
    }, [dispatch])
  );


  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  if (error)
    return (
      <View style={styles.center}>
        <Text>Hata: {String(error)}</Text>
      </View>
    );

  return (
    <SafeAreaView style={{flex:1, padding:10,}}>
    <View style={styles.screen}>
      <Image style={styles.image}
       source={require('../../assets/image/logo.png')}/>
      <Text style={styles.header}>For you</Text>
      
 

      <FlatList
        data={articles}
        keyExtractor={(item) => item.slug}
        initialNumToRender={30}
        maxToRenderPerBatch={20}
        windowSize={10}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("ArticlePage", { slug: item?.slug })
              }
            >
              <View style={styles.row}>
                <Image
                  source={{ uri: item.author?.image }}
                  style={styles.avatar}
                />
                <View style={styles.titleWrap}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.meta} numberOfLines={2}>
                    @{item.author?.username}
                  </Text>
                </View>

                <View style={styles.actions}>
                  <TouchableOpacity onPress={onShare} style={styles.iconBtn}>
                    <Ionicons name="share-outline" size={20} />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>

              {Array.isArray(item.tagList) && item.tagList.length > 0 && (
                <View style={styles.tagsWrap}>
                  {item.tagList.slice(0, 6).map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>#{tag}</Text>
                    </View>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
    </SafeAreaView>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "white-smoke" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: {
    fontWeight: "700",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
    fontSize: 29,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e5e5",
  },
  searchBar: {
    width: "95%",
    height: 35,
    borderWidth: 1,
    justifyContent: "center",
    alignSelf: "center",
    borderColor: "grey",
  },

  listContent: { padding: 16, paddingBottom: 24 },
  separator: { height: 12 },

  card: {
    backgroundColor: "#f7f7f8",
    borderRadius: 12,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ececec",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  row: { flexDirection: "row", alignItems: "center" },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: "#ddd",
  },

  titleWrap: { flex: 1, marginLeft: 10, paddingRight: 8 },

  title: { fontSize: 16, fontWeight: "700", color: "#111" },

  meta: { marginTop: 2, fontSize: 18, color: "#777" },

  actions: { flexDirection: "row", alignItems: "center" },

  iconBtn: { padding: 6, marginLeft: 2 },

  description: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 20,
    color: "#444",
  },

  tagsWrap: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#eee",
    borderRadius: 999,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e1e1e1",
  },
  tagText: { fontSize: 14, color: "#333" },
  image:{
    width: 400,
    height: 70,
    right: 60,
  }
}); 

