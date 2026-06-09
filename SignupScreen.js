
import React, {
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Formik } from "formik";

import * as Yup from "yup";

import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../firebaseConfig";

const validationSchema =
  Yup.object({
    name: Yup.string()
      .min(
        3,
        "Name too short"
      )
      .required(
        "Name is required"
      ),

    email: Yup.string()
      .email(
        "Invalid email"
      )
      .required(
        "Email is required"
      ),

    password: Yup.string()
      .min(
        6,
        "Minimum 6 characters"
      )
      .required(
        "Password is required"
      ),

    confirmPassword:
      Yup.string()
        .oneOf(
          [Yup.ref("password")],
          "Passwords do not match"
        )
        .required(
          "Confirm Password required"
        ),
  });

export default function SignupScreen({
  navigation,
}) {
  const [loading, setLoading] =
    useState(false);

  const handleSignup =
    async (
      values,
      { resetForm }
    ) => {
      if (
        !values.name ||
        !values.email ||
        !values.password ||
        !values.confirmPassword
      ) {
        Alert.alert(
          "Error",
          "Please fill all fields"
        );

        return;
      }

      try {
        setLoading(true);

        const trimmedEmail =
          values.email
            .trim()
            .toLowerCase();

        // CREATE ACCOUNT

        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            trimmedEmail,
            values.password
          );

        const user =
          userCredential.user;

        // USER DATA

        const userData = {
          uid: user.uid,
          name: values.name,
          email: trimmedEmail,
          role: "user",
          createdAt:
            new Date().toISOString(),
        };

        // SAVE TO FIRESTORE

        await setDoc(
          doc(
            db,
            "users",
            user.uid
          ),
          userData
        );

        setLoading(false);

        resetForm();

        Alert.alert(
          "Success",
          "Registered Successfully!",
          [
            {
              text: "OK",
              onPress: () =>
                navigation.navigate(
                  "Login"
                ),
            },
          ]
        );
      } catch (error) {
        console.log(
          "SIGNUP ERROR:",
          error
        );

        setLoading(false);

        // EMAIL ALREADY EXISTS

        if (
          error.code ===
          "auth/email-already-in-use"
        ) {
          Alert.alert(
            "Account Exists",
            "This email is already registered"
          );

          return;
        }

        // INVALID EMAIL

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

        // WEAK PASSWORD

        if (
          error.code ===
          "auth/weak-password"
        ) {
          Alert.alert(
            "Weak Password",
            "Password should be at least 6 characters"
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
            "Check internet connection"
          );

          return;
        }

        Alert.alert(
          "Signup Failed",
          "Something went wrong"
        );
      }
    };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={
        Platform.OS ===
        "ios"
          ? "padding"
          : "height"
      }
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={
          false
        }
      >
        <StatusBar hidden />

        <LinearGradient
          colors={[
            "#6C5CE7",
            "#6C5CE7",
          ]}
          style={
            styles.container
          }
        >
          <View
            style={
              styles.topArea
            }
          >
            <Text
              style={
                styles.heading
              }
            >
              Create Account
            </Text>

            <Text
              style={
                styles.subHeading
              }
            >
              Fill in details below
            </Text>
          </View>

          <View
            style={styles.card}
          >
            <Formik
              initialValues={{
                name: "",
                email: "",
                password: "",
                confirmPassword:
                  "",
              }}
              validationSchema={
                validationSchema
              }
              onSubmit={
                handleSignup
              }
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <>
                  <Text
                    style={
                      styles.label
                    }
                  >
                    Full Name
                  </Text>

                  <TextInput
                    placeholder="Enter Full Name"
                    style={
                      styles.input
                    }
                    value={
                      values.name
                    }
                    onChangeText={handleChange(
                      "name"
                    )}
                    onBlur={handleBlur(
                      "name"
                    )}
                  />

                  {touched.name &&
                    errors.name && (
                      <Text
                        style={
                          styles.errorText
                        }
                      >
                        {
                          errors.name
                        }
                      </Text>
                    )}

                  <Text
                    style={
                      styles.label
                    }
                  >
                    Email
                  </Text>

                  <TextInput
                    placeholder="user@gmail.com"
                    style={
                      styles.input
                    }
                    value={
                      values.email
                    }
                    onChangeText={handleChange(
                      "email"
                    )}
                    onBlur={handleBlur(
                      "email"
                    )}
                    autoCapitalize="none"
                  />

                  {touched.email &&
                    errors.email && (
                      <Text
                        style={
                          styles.errorText
                        }
                      >
                        {
                          errors.email
                        }
                      </Text>
                    )}

                  <Text
                    style={
                      styles.label
                    }
                  >
                    Password
                  </Text>

                  <TextInput
                    placeholder="••••••••"
                    secureTextEntry
                    style={
                      styles.input
                    }
                    value={
                      values.password
                    }
                    onChangeText={handleChange(
                      "password"
                    )}
                    onBlur={handleBlur(
                      "password"
                    )}
                  />

                  {touched.password &&
                    errors.password && (
                      <Text
                        style={
                          styles.errorText
                        }
                      >
                        {
                          errors.password
                        }
                      </Text>
                    )}

                  <Text
                    style={
                      styles.label
                    }
                  >
                    Confirm Password
                  </Text>

                  <TextInput
                    placeholder="••••••••"
                    secureTextEntry
                    style={
                      styles.input
                    }
                    value={
                      values.confirmPassword
                    }
                    onChangeText={handleChange(
                      "confirmPassword"
                    )}
                    onBlur={handleBlur(
                      "confirmPassword"
                    )}
                  />

                  {touched.confirmPassword &&
                    errors.confirmPassword && (
                      <Text
                        style={
                          styles.errorText
                        }
                      >
                        {
                          errors.confirmPassword
                        }
                      </Text>
                    )}

                  <TouchableOpacity
                    style={
                      styles.button
                    }
                    onPress={
                      handleSubmit
                    }
                    disabled={
                      loading
                    }
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text
                        style={
                          styles.buttonText
                        }
                      >
                        Create
                        Account
                      </Text>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate(
                        "Login"
                      )
                    }
                  >
                    <Text
                      style={
                        styles.loginText
                      }
                    >
                      Already have
                      account?{" "}
                      <Text
                        style={
                          styles.loginLink
                        }
                      >
                        Login
                      </Text>
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </Formik>
          </View>
        </LinearGradient>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
    },

    topArea: {
      paddingTop: 70,
      paddingHorizontal: 22,
      paddingBottom: 55,
    },

    heading: {
      color: "#fff",
      fontSize: 24,
      fontWeight: "bold",
    },

    subHeading: {
      color: "#E7DEFF",
      fontSize: 14,
      marginTop: 8,
    },

    card: {
      flex: 1,
      backgroundColor:
        "#F8F8F8",
      borderTopLeftRadius: 40,
      borderTopRightRadius: 40,
      paddingHorizontal: 20,
      paddingTop: 35,
      paddingBottom: 30,
    },

    label: {
      color: "#666",
      fontSize: 15,
      marginBottom: 8,
      marginTop: 16,
    },

    input: {
      height: 55,
      backgroundColor:
        "#ECEAF5",
      borderRadius: 14,
      paddingHorizontal: 18,
      borderWidth: 1,
      borderColor:
        "#D9CCFF",
      fontSize: 15,
      color: "#222",
    },

    errorText: {
      color: "red",
      fontSize: 12,
      marginTop: 5,
      marginLeft: 3,
    },

    button: {
      backgroundColor:
        "#6C5CE7",
      height: 55,
      borderRadius: 14,
      justifyContent:
        "center",
      alignItems: "center",
      marginTop: 28,
    },

    buttonText: {
      color: "#fff",
      fontSize: 17,
      fontWeight: "bold",
    },

    loginText: {
      textAlign: "center",
      color: "#666",
      marginTop: 18,
      fontSize: 14,
    },

    loginLink: {
      color: "#6C5CE7",
      fontWeight: "bold",
    },
  });

