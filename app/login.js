import React, { useState } from "react"; // React and useState
import {
  View, // box
  SafeAreaView, // safe area
  Image, // logo
  Text, // text
  TextInput, // typing boxes
  TouchableOpacity, // buttons and links
  ScrollView, // scrolling
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage"; // local storage
import { Stack, useRouter } from "expo-router"; // header options and navigation
import { icons } from "../constants"; // logo icon
import { commonStyles as s } from "../constants/styles"; // shared styles
import { validateLogin } from "../utils/validation"; // login rules

const Login = () => {
  const [email, setEmail] = useState(""); // typed email
  const [password, setPassword] = useState(""); // typed password
  const [errors, setErrors] = useState({}); // error text per field
  const [message, setMessage] = useState(""); // red banner text
  const router = useRouter(); // navigation

  const handleLogin = async () => { // checks the typed details against the saved ones
    try {
      const saved = await AsyncStorage.getItem("userDetails"); // read what signup saved
      if (!saved) { // nothing saved yet
        setMessage("No account found. Please sign up first."); // tell the user
        return; // stop
      }
      const parsed = JSON.parse(saved); // turn the saved text back into an object
      const emailMatches = email.trim().toLowerCase() === parsed.email; // same email?
      const passwordMatches = password === parsed.password; // same password?
      if (emailMatches && passwordMatches) { // both correct
        await AsyncStorage.setItem("isLoggedIn", "true"); // remember that the user is logged in
        setMessage(""); // clear the banner
        router.replace("/home"); // open Home (replace = back button will not return to login)
      } else { // wrong details
        setMessage("Incorrect email or password."); // show the login error
      }
    } catch (error) { // reading storage failed
      console.error("Error accessing AsyncStorage", error); // print problem
      setMessage("Something went wrong. Please try again."); // tell the user
    }
  };

  const handleLoginPress = () => { // runs when Login is pressed
    const foundErrors = validateLogin({ email, password }); // check empty fields and email format
    setErrors(foundErrors); // show field messages
    if (Object.keys(foundErrors).length > 0) { // errors found
      setMessage("Please fix the errors below."); // banner
      return; // stop
    }
    handleLogin(); // fields are fine, now check the saved account
  };

  return (
    <SafeAreaView style={s.screen}>
      {/* hide header bar */}
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={s.container}>
        {/* round logo */}
        <View style={s.logoWrap}>
          <Image source={icons.menu} style={s.logo} />
        </View>
        <Text style={s.title}>Welcome Back</Text>
        <Text style={s.subtitle}>Log in to continue learning</Text>

        {/* red banner */}
        {message ? (
          <View style={s.banner}>
            <Text style={s.bannerText}>{message}</Text>
          </View>
        ) : null}

        {/* email field */}
        <View style={s.fieldBox}>
          <TextInput
            style={[s.input, errors.email && s.inputError]} // red border on error
            value={email} // current email
            onChangeText={setEmail} // update while typing
            placeholder="Email" // hint
            keyboardType="email-address" // @ keyboard
            autoCapitalize="none" // no capitals
          />
          {errors.email ? <Text style={s.errorText}>{errors.email}</Text> : null}
        </View>

        {/* password field */}
        <View style={s.fieldBox}>
          <TextInput
            style={[s.input, errors.password && s.inputError]} // red border on error
            value={password} // current password
            onChangeText={setPassword} // update while typing
            placeholder="Password" // hint
            secureTextEntry={true} // hide characters
          />
          {errors.password ? <Text style={s.errorText}>{errors.password}</Text> : null}
        </View>

        {/* Login button */}
        <TouchableOpacity style={s.button} onPress={handleLoginPress}>
          <Text style={s.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* link to signup */}
        <View style={s.row}>
          <Text>Don't have an account?</Text>
          <TouchableOpacity onPress={() => router.push("/signup")}>
            <Text style={s.linkText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login; // makes this file the /login screen
