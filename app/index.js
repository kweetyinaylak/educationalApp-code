import React, { useEffect, useState } from "react"; // state and effect
import { View, ActivityIndicator } from "react-native"; // View and a loading spinner
import AsyncStorage from "@react-native-async-storage/async-storage"; // local storage
import { Redirect } from "expo-router"; // sends the user to another screen
import { colors } from "../constants/styles"; // spinner color

const Index = () => {
  const [isLoading, setIsLoading] = useState(true); // true while we check storage
  const [isLoggedIn, setIsLoggedIn] = useState(false); // result of the check

  useEffect(() => { // runs once when the app opens
    const checkLoginState = async () => {
      try {
        const value = await AsyncStorage.getItem("isLoggedIn"); // read the login flag
        setIsLoggedIn(value === "true"); // true only if the flag says "true"
      } catch (error) {
        console.error("Error reading login state", error); // print problem
      }
      setIsLoading(false); // checking is finished
    };
    checkLoginState(); // call it
  }, []); // only once

  if (isLoading) { // still checking: show a spinner in the middle
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <Redirect href={isLoggedIn ? "/home" : "/login"} />; // logged in -> Home, otherwise -> Login
};

export default Index; // makes this file the first screen "/"
