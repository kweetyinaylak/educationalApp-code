import React, { useState } from "react"; // React and useState (remembers values typed by the user)
import {
  View, // a box that holds other things
  SafeAreaView, // keeps content away from notches and the status bar
  Image, // shows the logo
  Text, // shows text
  TextInput, // typing boxes
  TouchableOpacity, // pressable button or link
  ScrollView, // lets the form scroll on small screens
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage"; // local storage (saves data on the device)
import { Stack, useRouter } from "expo-router"; // Stack.Screen sets header options; useRouter moves between screens
import { icons } from "../constants"; // the logo icon
import { commonStyles as s } from "../constants/styles"; // shared styles, nicknamed "s"
import { validateSignup } from "../utils/validation"; // the rules from Part 3

const SignUp = () => {
  const [userName, setUserName] = useState(""); // text typed in the username box
  const [email, setEmail] = useState(""); // text typed in the email box
  const [password, setPassword] = useState(""); // text typed in the password box
  const [errors, setErrors] = useState({}); // error message for each field
  const [message, setMessage] = useState(""); // the red banner at the top of the form
  const router = useRouter(); // lets us go to other screens

  const handleRegister = async () => { // runs when Sign Up is pressed
    const foundErrors = validateSignup({ userName, email, password }); // check all fields
    setErrors(foundErrors); // show the field messages
    if (Object.keys(foundErrors).length > 0) { // at least one error was found
      setMessage("Please fix the errors below."); // show the banner
      return; // stop here, do not save
    }
    try { // saving can fail, so we protect it
      const userDetails = {
        userName: userName.trim(), // saved username without extra spaces
        email: email.trim().toLowerCase(), // saved email in lowercase so login is not case sensitive
        password, // saved password (plain text only because this is a practice lab)
      };
      await AsyncStorage.setItem("userDetails", JSON.stringify(userDetails)); // save the object as text under the key "userDetails"
      setMessage(""); // clear the banner
      router.push("/login"); // registration done, open the login screen
    } catch (error) { // something went wrong while saving
      console.error("Error saving user details", error); // print the problem for developers
      setMessage("Could not save your details. Please try again."); // tell the user
    }
  };

  return (
    <SafeAreaView style={s.screen}>
      {/* hide the default header bar */}
      <Stack.Screen options={{ headerShown: false }} />
      {/* ScrollView so small screens can scroll */}
      <ScrollView contentContainerStyle={s.container}>
        {/* round logo */}
        <View style={s.logoWrap}>
          <Image source={icons.menu} style={s.logo} />
        </View>
        <Text style={s.title}>Create Account</Text>
        <Text style={s.subtitle}>Join the learning app</Text>

        {/* red banner, shown only when message has text */}
        {message ? (
          <View style={s.banner}>
            <Text style={s.bannerText}>{message}</Text>
          </View>
        ) : null}

        {/* username field */}
        <View style={s.fieldBox}>
          <TextInput
            style={[s.input, errors.userName && s.inputError]} // normal style, plus red border if this field has an error
            value={userName} // shows the current value
            onChangeText={setUserName} // saves every typed letter into state
            placeholder="Username" // grey hint text
            autoCapitalize="none" // do not capitalize the first letter
            testID="userName" // name used by tests
          />
          {errors.userName ? <Text style={s.errorText}>{errors.userName}</Text> : null}
        </View>

        {/* email field */}
        <View style={s.fieldBox}>
          <TextInput
            style={[s.input, errors.email && s.inputError]} // red border when email has an error
            value={email} // current email
            onChangeText={setEmail} // update state while typing
            placeholder="Email" // hint
            keyboardType="email-address" // phone shows the keyboard with @
            autoCapitalize="none" // no automatic capitals
            testID="email" // name used by tests
          />
          {errors.email ? <Text style={s.errorText}>{errors.email}</Text> : null}
        </View>

        {/* password field */}
        <View style={s.fieldBox}>
          <TextInput
            style={[s.input, errors.password && s.inputError]} // red border when password has an error
            value={password} // current password
            onChangeText={setPassword} // update state while typing
            placeholder="Password" // hint
            secureTextEntry={true} // hides the characters as dots
            testID="password" // name used by tests
          />
          {errors.password ? <Text style={s.errorText}>{errors.password}</Text> : null}
        </View>

        {/* Sign Up button */}
        <TouchableOpacity style={s.button} onPress={handleRegister} testID="handleRegister">
          <Text style={s.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* link to the login screen */}
        <View style={s.row}>
          <Text>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={s.linkText}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp; // lets expo-router use this file as the /signup screen
