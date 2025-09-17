import React, { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMeThunk, getArticlesByAuthorThunk } from "../../api";
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import LogoutButton from "../components/LogOutButton";
import ShowAlert from "../components/EditAlert";

const Profile = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const user = useSelector((state) => state.auth.user);
  const articles = useSelector((state) => state.articles.list); 

  useFocusEffect(
    useCallback(() => {
      dispatch(getMeThunk());
    }, [dispatch])
  );

  useEffect(() => {
    if (user?.username) {
      dispatch(getArticlesByAuthorThunk(user.username));
    }
  }, [dispatch, user?.username]);

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.row}>
        <Image
          style={styles.avatarImg}
          source={{ uri: user.image || "https://i.pravatar.cc/100" }}
        />
        <Text style={styles.username}>@{user.username}</Text>
        <View style={{ marginLeft: "auto" }}>
          <LogoutButton />
        </View>
      </View>

      <View style={styles.rowbutton}>
        <TouchableOpacity style={styles.buttons1}>
          <Text>View stats</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttons2}>
          <Text style={{ color: "white", alignSelf: "center" }}>
            Edit your Profile
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={articles}
        keyExtractor={(item) => item.slug}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Public Stories</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("ArticlePage", { slug: item?.slug })
              }
            >
              <Text style={styles.title}>{item.title}</Text>
              <View
                style={{ flexDirection: "row", justifyContent: "space-between" }}
              >
                <Text style={styles.description}>
                  {(item.description ?? "").slice(0, 36)}...
                </Text>
                <ShowAlert slug={item.slug} />
              </View>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate("CreateArticle")}
        style={styles.fab}
        activeOpacity={0.9}
      >
        <Ionicons name="add" size={26} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "white-smoke", paddingTop: 36 },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 25, marginBottom: 12 },
  avatarImg: { height: 64, width: 64, borderRadius: 6, marginRight: 20, backgroundColor: "#E9E9E9" },
  username: { fontSize: 27, fontWeight: "600", color: "#222" },
  rowbutton: { flexDirection: "row", justifyContent: "space-around", margin: 20 },
  buttons1: { borderWidth: 1, borderRadius: 19, width: '47%', height: 30, justifyContent: "center", alignItems: 'center'},
  buttons2: { borderWidth: 2, borderRadius: 19, width: '47%', height: 30, justifyContent: "center", backgroundColor: "black", borderColor: "black" },
  listContent: { paddingHorizontal: 16, paddingBottom: 96 },
  separator: { height: 10 },
  card: { borderRadius: 14, paddingVertical: 20, paddingHorizontal: 17, backgroundColor: "#f7f7f8", borderColor: "#ececec", },
  title: { fontSize: 19, fontWeight: "700", color: "#111", marginBottom: 6 },
  description: { fontSize: 17, color: "#555", lineHeight: 20 },
  emptyText: { textAlign: "center", color: "#777", marginTop: 24, fontSize: 14 },
  fab: { position: "absolute", right: 20, bottom: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: "#111", alignItems: "center", justifyContent: "center" },
  container: { flex: 1, paddingTop: 100, alignItems: "center" },
});
