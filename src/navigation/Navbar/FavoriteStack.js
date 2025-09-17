import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Favorite from "../../screens/Favorite";
import CreateArticle from "../../screens/CreateArticle";

const FavoriteStack = createNativeStackNavigator();

const FavoriteStackScreen = () => (
  <FavoriteStack.Navigator>
    <FavoriteStack.Screen name="Favorite" component={Favorite} options={{ title: "Reading List" }} />
    <FavoriteStack.Screen name="Create Article" component={CreateArticle}/>
  </FavoriteStack.Navigator>
);

export default FavoriteStackScreen;
