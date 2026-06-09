
import React, {
  useState,
  useContext,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebaseConfig";

import {
  AuthContext,
} from "../context/AuthContext";

export default function LoginScreen({
  navigation,
}) {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const {
    setUser,
    setIsAdmin,
  } = useContext(AuthContext);

  // LOGIN FUNCTION

  const handleLogin =
    async () => {
      if (
        !email ||
        !password
      ) {
        Alert.alert(
          "Error",
          "Please fill all fields"
        );

        return;
      }

      try {
        setLoading(true);

        // ADMIN LOGIN

        if (
          email.trim() ===
            "admin@gmail.com" &&
          password ===
            "admin123"
        ) {
          setIsAdmin(true);

          setUser({
            name: "Admin",
            email:
              "admin@gmail.com",
            role: "admin",
          });

          setLoading(false);

          Alert.alert(
            "Success",
            "Admin Login Successful!"
          );

          navigation.reset({
            index: 0,
            routes: [
              {
                name:
                  "Admin",
              },
            ],
          });

          return;
        }

        // FIREBASE LOGIN

        const userCredential =
          await signInWithEmailAndPassword(
            auth,
            email
              .trim()
              .toLowerCase(),
            password
          );

        const firebaseUser =
          userCredential.user;

        let fullName =
          firebaseUser.email.split(
            "@"
          )[0];

        // GET USER DATA FROM FIRESTORE

        try {
          const userRef = doc(
            db,
            "users",
            firebaseUser.uid
          );

          const userSnap =
            await getDoc(
              userRef
            );

          if (
            userSnap.exists()
          ) {
            const userData =
              userSnap.data();

            fullName =
              userData.name;
          }
        } catch (firestoreError) {
          console.log(
            "Firestore Error:",
            firestoreError
          );
        }

        // SET USER

        setUser({
          uid: firebaseUser.uid,
          email:
            firebaseUser.email,
          name: fullName,
          role: "user",
        });

        setIsAdmin(false);

        setLoading(false);

        Alert.alert(
          "Success",
          "Login Successful!"
        );

        navigation.reset({
          index: 0,
          routes: [
            {
              name:
                "Home",
            },
          ],
        });
      } catch (error) {
        console.log(
          "LOGIN ERROR:",
          error
        );

        setLoading(false);

        // USER NOT FOUND

        if (
          error.code ===
          "auth/user-not-found"
        ) {
          Alert.alert(
            "Not Registered",
            "Register yourself first!"
          );

          return;
        }

        // WRONG PASSWORD

        if (
          error.code ===
            "auth/wrong-password" ||
          error.code ===
            "auth/invalid-credential"
        ) {
          Alert.alert(
            "Login Failed",
            "Invalid email or password"
          );

          return;
        }

        // INVALID EMAIL FORMAT

        if (
          error.code ===
          "auth/invalid-email"
        ) {
          Alert.alert(
            "Invalid Email",
            "Please enter valid email"
          );

          return;
        }

        // NETWORK ERROR

        if (
          error.code ===
          "auth/network-request-failed"
        ) {
          Alert.alert(
            "Network Error",
            "Check your internet connection"
          );

          return;
        }

        Alert.alert(
          "Login Failed",
          "Something went wrong"
        );
      }
    };

  return (
    <LinearGradient
      colors={[
        "#6C5CE7",
        "#5A4FCF",
      ]}
      style={styles.container}
    >
      <StatusBar hidden />

      <View
        style={
          styles.topSection
        }
      >
        <Text
          style={
            styles.welcome
          }
        >
          Welcome Back 👋
        </Text>

        <Text
          style={
            styles.subText
          }
        >
          Sign in to your
          account
        </Text>
      </View>

      <View
        style={
          styles.bottomSection
        }
      >
        <Text
          style={styles.label}
        >
          Email Address
        </Text>

        <TextInput
          placeholder="user@gmail.com"
          style={styles.input}
          value={email}
          onChangeText={
            setEmail
          }
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text
          style={styles.label}
        >
          Password
        </Text>

        <TextInput
          placeholder="••••••••"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={
            setPassword
          }
        />

        <TouchableOpacity
          style={styles.button}
          onPress={
            handleLogin
          }
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text
              style={
                styles.buttonText
              }
            >
              Sign In
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate(
              "Signup"
            )
          }
        >
          <Text
            style={
              styles.signup
            }
          >
            Don't have
            account?{" "}
            <Text
              style={{
                color:
                  "#6C5CE7",
                fontWeight:
                  "bold",
              }}
            >
              Sign Up
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
    },

    topSection: {
      flex: 0.4,
      justifyContent:
        "center",
      paddingHorizontal: 30,
    },

    welcome: {
      color: "#fff",
      fontSize: 32,
      fontWeight: "bold",
    },

    subText: {
      color: "#EAEAEA",
      marginTop: 10,
      fontSize: 15,
    },

    bottomSection: {
      flex: 0.6,
      backgroundColor:
        "#fff",
      borderTopLeftRadius: 40,
      borderTopRightRadius: 40,
      padding: 25,
    },

    label: {
      color: "#555",
      marginBottom: 8,
      marginTop: 8,
      fontSize: 15,
    },

    input: {
      backgroundColor:
        "#F4F4F4",
      padding: 15,
      borderRadius: 12,
      marginBottom: 20,
      fontSize: 15,
    },

    button: {
      backgroundColor:
        "#6C5CE7",
      padding: 16,
      borderRadius: 12,
      alignItems:
        "center",
      marginTop: 15,
    },

    buttonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },

    signup: {
      textAlign: "center",
      marginTop: 25,
      color: "#666",
      fontSize: 14,
    },
  });
