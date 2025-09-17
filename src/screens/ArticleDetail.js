import React, { useEffect } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Image } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Entypo from "@expo/vector-icons/Entypo";
import { Ionicons } from "@expo/vector-icons";

import { getArticleBySlug } from "../../api";
import AddFavoriteAlert from "../components/AddFavoriteAlert";
import { onShare } from "../components/ShareExample";

const ArticleDetail = ({ route }) => {
  const slug = route?.params?.slug;
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const { current: article, loading, error } = useSelector((s) => s.getArticles);

  useEffect(() => {
    if (slug) dispatch(getArticleBySlug(slug));
  }, [dispatch, slug]);

  if (!slug) return <Center><Text>Slug eksik</Text></Center>;
  if (loading) return <Center><ActivityIndicator size="large" /></Center>;
  if (error) return <Center><Text>Hata: {String(error)}</Text></Center>;
  if (!article) return <Center><Text>Makale bulunamadı.</Text></Center>;

  const createdAt = article.createdAt ?? "";
  const updatedAt = article.updatedAt ?? "";
  const author = article.author ?? {};
  const avatarUri = author.image || undefined;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.authorRow}>
          {avatarUri && <Image source={{ uri: avatarUri }} style={styles.avatar} />}
          <View style={{ marginLeft: 10, flex: 1 }}>
            {author.username && <Text style={styles.username}>@{author.username}</Text>}
            {author.bio && <Text style={styles.bio}>{author.bio}</Text>}
          </View>
        </View>

        <Text style={styles.title}>{article.title}</Text>
        {article.description && <Text style={styles.desc}>{article.description}</Text>}
        {article.body && <Text style={styles.body}>{article.body}</Text>}

        {Array.isArray(article.tagList) && article.tagList.length > 0 && (
          <View style={styles.tagsWrap}>
            {article.tagList.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.dateWrap}>
          <Text style={styles.date}>Created: {createdAt}</Text>
          <Text style={styles.date}>Updated: {updatedAt}</Text>
        </View>

        <View style={styles.actions}>
          <AddFavoriteAlert article={article} slug={slug} />

          <Ionicons
            name="heart"
            size={24}
            color={article.favorited ? "crimson" : "#444"}
            style={{ display: "none" }}
          />

          <Entypo
            name="share"
            size={24}
            color="#444"
            onPress={onShare}
          />

          <FontAwesome5
            name="comment"
            size={24}
            color="#444"
            onPress={() => navigation.navigate("Comment", { slug })}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const Center = ({ children }) => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 16 }}>
    {children}
  </View>
);

export default ArticleDetail;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  authorRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#eee" },
  username: { fontSize: 16, fontWeight: "bold" },
  bio: { color: "#555", fontSize: 14 },
  title: { fontSize: 22, fontWeight: "700", color: "#111", marginBottom: 6 },
  desc: { fontSize: 16, color: "#444", marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 22 },
  tagsWrap: { flexDirection: "row", flexWrap: "wrap", marginVertical: 12 },
  tag: { backgroundColor: "#eee", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginRight: 8, marginBottom: 6 },
  tagText: { fontSize: 13, color: "#333" },
  dateWrap: { marginTop: 16, alignItems: "flex-end" },
  date: { fontSize: 12, color: "#777" },
  actions: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 16, borderTopWidth: 1, borderColor: "#ddd", marginTop: 16 },
});
