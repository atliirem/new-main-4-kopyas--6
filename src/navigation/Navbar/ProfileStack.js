import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Profile from "../../screens/Profile";
import CreateArticle from "../../screens/CreateArticle";
import EditArticleScreen from "../../screens/EditArticleScreen";
import HomePage from "../../screens/HomePage";
const ProfileStack = createNativeStackNavigator();

const ProfileStackScreen = () => (
  <ProfileStack.Navigator screenOptions={{headerShown:false}}>
    <ProfileStack.Screen name="Profile" component={Profile} options={{ title: "Profile" }} />
    <ProfileStack.Screen name="CreateArticle" component={CreateArticle} options={{ title: "Create Article" }} />
    <ProfileStack.Screen name="EditArticleScreen" component={EditArticleScreen} options={{ title: "Edit Article" }} />
  </ProfileStack.Navigator>
);

export default ProfileStackScreen;
