import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";

import HomeStackScreen from "./Navbar/HomeStack";
import FavoriteStackScreen from "./Navbar/FavoriteStack";
import ProfileStackScreen from "./Navbar/ProfileStack";

const Tab = createBottomTabNavigator();

const Tabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color, size }) => {
        let icon = "ellipse-outline";
        if (route.name === "HomeStack") icon = focused ? "home" : "home-outline";
        if (route.name === "FavoriteStack") icon = focused ? "heart" : "heart-outline";
        if (route.name === "ProfileStack") icon = focused ? "person" : "person-outline";
        return <Ionicons name={icon} size={size} color={color} />;
      },
      tabBarActiveTintColor: "#e11d48",
      tabBarInactiveTintColor: "black",
    })}
  >
    <Tab.Screen name="HomeStack" component={HomeStackScreen} options={{ title: "Home" }} />
    <Tab.Screen name="FavoriteStack" component={FavoriteStackScreen} options={{ title: "Reading List" }} />
    <Tab.Screen name="ProfileStack" component={ProfileStackScreen} options={{ title: "Profile" }} />
  </Tab.Navigator>
);

export default Tabs;
