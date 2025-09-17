import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomePage from "../../screens/HomePage";
import ArticleDetail from "../../screens/ArticleDetail";
import Comment from "../../screens/Comment";
import CreateArticle from "../../screens/CreateArticle";

const HomeStack = createNativeStackNavigator();

const HomeStackScreen = () => (
  <HomeStack.Navigator screenOptions={{headerShown:false}}>
    <HomeStack.Screen name="Home" component={HomePage} options={{ title: "Home" }} />
    <HomeStack.Screen name="ArticlePage" component={ArticleDetail} options={{ title: "Article" }} />
    <HomeStack.Screen name="Comment" component={Comment} options={{ title: "Comments" }} />
    <HomeStack.Screen name="CreateArticle" component={CreateArticle} options={{ title: "Create" }} />
  </HomeStack.Navigator>
);

export default HomeStackScreen;
