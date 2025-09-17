import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Favorite from "../../screens/Favorite";

const FavoriteStack = createNativeStackNavigator();

const FavoriteStackScreen = () => (
  <FavoriteStack.Navigator>
    <FavoriteStack.Screen name="Favorite" component={Favorite} options={{ title: "Reading List" }} />
  </FavoriteStack.Navigator>
);

export default FavoriteStackScreen;
