import React, { useEffect, useState } from "react"; // useEffect runs code when the screen opens
import { View, SafeAreaView, Image, Text, TouchableOpacity } from "react-native"; // building blocks
import AsyncStorage from "@react-native-async-storage/async-storage"; // local storage
import { Stack, useRouter } from "expo-router"; // header options and navigation
import { icons } from "../constants"; // logo icon
import { commonStyles as s } from "../constants/styles"; // shared styles

const Home = () => {
  const [userName, setUserName] = useState(""); // name to show in the welcome line
  const router = useRouter(); // navigation

  useEffect(() => { // runs once when the screen opens
    const loadUser = async () => { // reads the saved user
      const saved = await AsyncStorage.getItem("userDetails"); // read from storage
      if (saved) setUserName(JSON.parse(saved).userName); // show the saved username
    };
    loadUser(); // call it
  }, []); // [] means "only once"

  const handleLogout = async () => { // runs when Logout is pressed
    await AsyncStorage.setItem("isLoggedIn", "false"); // remember that the user logged out
    router.replace("/login"); // go back to login
  };

  return (
    <SafeAreaView style={s.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={s.container}>
        <View style={s.logoWrap}>
          <Image source={icons.menu} style={s.logo} />
        </View>
        <Text style={s.title}>Welcome, {userName}!</Text>
        <Text style={s.subtitle}>You are logged in to the Educational App.</Text>
        <TouchableOpacity style={s.button} onPress={handleLogout}>
          <Text style={s.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Home; // makes this file the /home screen

