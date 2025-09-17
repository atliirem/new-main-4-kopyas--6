import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Tabs from "../Navbar";


import CreateArticle from "../../screens/CreateArticle";
import ArticleDetail from "../../screens/ArticleDetail";
import Comment from "../../screens/Comment";
import Profile from "../../screens/Profile";
import EditArticleScreen from "../../screens/EditArticleScreen";

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
     
      <Stack.Screen
        name="Tabs"
        component={Tabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen name="Profile" component={Profile}/>
      <Stack.Screen name="CreateArticle" component={CreateArticle} />
      <Stack.Screen name="ArticlePage" component={ArticleDetail} />
      <Stack.Screen name="Comment" component={Comment} />
      <Stack.Screen name="EditArticleScreen" component={EditArticleScreen}/>
    </Stack.Navigator>
  );
}
