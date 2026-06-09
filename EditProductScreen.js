import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import {
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebaseConfig";

export default function EditProductScreen({
  route,
  navigation,
}) {
  const { product } = route.params;

  const [name, setName] = useState(
    product.name
  );

  const [price, setPrice] = useState(
    product.price
  );

  const [category, setCategory] =
    useState(product.category);

  const [stock, setStock] = useState(
    product.stock
  );

  const [description, setDescription] =
    useState(product.description);

  const [image, setImage] = useState(
    product.image
  );

  const [loading, setLoading] =
    useState(false);

  const pickImage = async () => {
    const result =
      await ImagePicker.launchImageLibraryAsync(
        {
          mediaTypes:
            ImagePicker.MediaTypeOptions
              .Images,

          allowsEditing: true,

          quality: 1,
        }
      );

    if (!result.canceled) {
      setImage(
        result.assets[0].uri
      );
    }
  };

  const updateProduct = async () => {
    if (
      !name ||
      !price ||
      !category ||
      !stock
    ) {
      Alert.alert(
        "Please fill all fields"
      );

      return;
    }

    try {
      setLoading(true);

      await updateDoc(
        doc(
          db,
          "products",
          product.id
        ),
        {
          name,
          price,
          category,
          stock,
          description,
          image,
        }
      );

      setLoading(false);

      Alert.alert(
        "Success",
        "Product Updated Successfully"
      );

      navigation.goBack();
    } catch (error) {
      setLoading(false);

      Alert.alert(
        "Error",
        error.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#6C63FF", "#5A4FCF"]}
        style={styles.header}
      >
        <View style={styles.headerRow}>
          <Text style={styles.heading}>
            Edit Product
          </Text>

          <View style={styles.adminBadge}>
            <Text
              style={styles.adminText}
            >
              Admin
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <View style={styles.formContainer}>
          <TouchableOpacity
            style={styles.imagePicker}
            onPress={pickImage}
          >
            {image ? (
              <Image
                source={{ uri: image }}
                style={styles.image}
              />
            ) : (
              <>
                <Ionicons
                  name="image-outline"
                  size={38}
                  color="#6C63FF"
                />

                <Text
                  style={
                    styles.uploadText
                  }
                >
                  Upload Product Image
                </Text>
              </>
            )}
          </TouchableOpacity>

          <TextInput
            placeholder="Product Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Price (Rs.)"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            style={styles.input}
            placeholderTextColor="#888"
          />

          <View style={styles.row}>
            <TextInput
              placeholder="Category"
              value={category}
              onChangeText={
                setCategory
              }
              style={styles.smallInput}
              placeholderTextColor="#888"
            />

            <TextInput
              placeholder="Stock"
              value={stock}
              onChangeText={setStock}
              keyboardType="numeric"
              style={styles.smallInput}
              placeholderTextColor="#888"
            />
          </View>

          <TextInput
            placeholder="Description..."
            value={description}
            onChangeText={
              setDescription
            }
            multiline
            numberOfLines={5}
            style={styles.description}
            placeholderTextColor="#888"
          />

          <TouchableOpacity
            onPress={updateProduct}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[
                "#6C63FF",
                "#5A4FCF",
              ]}
              style={styles.button}
            >
              <Text
                style={styles.buttonText}
              >
                {loading
                  ? "Updating..."
                  : "Update Product"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    paddingTop: 60,
    paddingBottom: 35,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    paddingHorizontal: 22,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  heading: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  adminBadge: {
    backgroundColor: "#D8A62E",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
    marginLeft: 10,
  },

  adminText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  formContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  imagePicker: {
    height: 180,
    borderWidth: 2,
    borderColor: "#A79BFF",
    borderStyle: "dashed",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ECE9FF",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  uploadText: {
    color: "#6C63FF",
    marginTop: 10,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#ECE9FF",
    marginTop: 18,
    borderRadius: 14,
    paddingHorizontal: 18,
    height: 55,
    fontSize: 15,
    color: "#222",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  smallInput: {
    backgroundColor: "#ECE9FF",
    borderRadius: 14,
    paddingHorizontal: 18,
    height: 55,
    fontSize: 15,
    color: "#222",
    width: "48%",
  },

  description: {
    backgroundColor: "#ECE9FF",
    marginTop: 18,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingTop: 16,
    fontSize: 15,
    color: "#222",
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    marginTop: 28,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});