import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthService = {
  async getUser() {
    const jsonUser = await AsyncStorage.getItem("@USER");
    const token = await AsyncStorage.getItem("@TOKEN");

    if (token) {
      const user = JSON.parse(jsonUser);
      return { ...user, token };
    }
    return null;
  },

  async logout() {
    await AsyncStorage.removeItem("@authToken");
  },

  async setUser(user) {
    await AsyncStorage.setItem("@USER", JSON.stringify(user));
    await AsyncStorage.setItem("@TOKEN", user.token);
  },
};
