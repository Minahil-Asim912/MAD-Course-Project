// AddProductScreen.js

import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import * as ImagePicker from "expo-image-picker";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { db } from "../firebaseConfig";

export default function AddProductScreen({
  navigation,
}) {
  const [productName, setProductName] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [mainCategory, setMainCategory] =
    useState("");

  const [stock, setStock] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [image, setImage] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  // PICK IMAGE

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow gallery access"
        );

        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes:
            ImagePicker.MediaTypeOptions.Images,

          allowsEditing: true,

          aspect: [1, 1],

          quality: 1,
        });

      if (!result.canceled) {
        setImage(
          result.assets[0].uri
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  // UPLOAD IMAGE TO FIREBASE STORAGE

  const uploadImage = async () => {
    if (!image) return "";

    try {
      const response =
        await fetch(image);

      const blob =
        await response.blob();

      const storage =
        getStorage();

      const filename = `products/${Date.now()}`;

      const storageRef = ref(
        storage,
        filename
      );

      await uploadBytes(
        storageRef,
        blob
      );

      const downloadURL =
        await getDownloadURL(
          storageRef
        );

      return downloadURL;
    } catch (error) {
      console.log(
        "IMAGE UPLOAD ERROR:",
        error
      );

      return "";
    }
  };

  // ADD PRODUCT

  const handleAddProduct =
    async () => {
      if (
        !productName ||
        !price ||
        !category ||
        !mainCategory ||
        !stock ||
        !description
      ) {
        Alert.alert(
          "Error",
          "Please fill all fields"
        );

        return;
      }

      try {
        setLoading(true);

        let imageUrl = "";

        // UPLOAD IMAGE

        if (image) {
          imageUrl =
            await uploadImage();
        }

        // SAVE TO FIRESTORE

        await addDoc(
          collection(
            db,
            "products"
          ),
          {
            name: productName,

            price,

            category,

            mainCategory,

            stock,

            description,

            image: imageUrl,

            createdAt:
              serverTimestamp(),
          }
        );

        setLoading(false);

        Alert.alert(
          "Success",
          "Product Added Successfully"
        );

        navigation.goBack();
      } catch (error) {
        console.log(
          "ADD PRODUCT ERROR:",
          error
        );

        setLoading(false);

        Alert.alert(
          "Error",
          "Failed to add product"
        );
      }
    };

  return (
    <LinearGradient
      colors={[
        "#6C63FF",
        "#5A4FCF",
      ]}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            style={
              styles.backButton
            }
            onPress={() =>
              navigation.goBack()
            }
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <Text
            style={styles.heading}
          >
            Add Product
          </Text>

          <View
            style={
              styles.adminBadge
            }
          >
            <Text
              style={
                styles.adminText
              }
            >
              Admin
            </Text>
          </View>
        </View>

        {/* FORM */}

        <View style={styles.formCard}>
          {/* IMAGE PICKER */}

          <TouchableOpacity
            style={
              styles.imageUpload
            }
            onPress={pickImage}
          >
            {image ? (
              <Image
                source={{
                  uri: image,
                }}
                style={
                  styles.previewImage
                }
              />
            ) : (
              <>
                <Ionicons
                  name="cloud-upload-outline"
                  size={45}
                  color="#6C63FF"
                />

                <Text
                  style={
                    styles.uploadText
                  }
                >
                  Upload Product
                  Image
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* PRODUCT NAME */}

          <TextInput
            placeholder="Product Name"
            value={productName}
            onChangeText={
              setProductName
            }
            style={styles.input}
          />

          {/* PRICE */}

          <TextInput
            placeholder="Price"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            style={styles.input}
          />

          {/* CATEGORY */}

          <TextInput
            placeholder="Category (Summer / Winter / Sale)"
            value={category}
            onChangeText={
              setCategory
            }
            style={styles.input}
          />

          {/* MAIN CATEGORY */}

          <TextInput
            placeholder="Main Category (Female / Male / Fragrance / Sale)"
            value={mainCategory}
            onChangeText={
              setMainCategory
            }
            style={styles.input}
          />

          {/* STOCK */}

          <TextInput
            placeholder="Stock"
            value={stock}
            onChangeText={setStock}
            keyboardType="numeric"
            style={styles.input}
          />

          {/* DESCRIPTION */}

          <TextInput
            placeholder="Description..."
            value={description}
            onChangeText={
              setDescription
            }
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            style={
              styles.description
            }
          />

          {/* ADD BUTTON */}

          <TouchableOpacity
            style={styles.addButton}
            onPress={
              handleAddProduct
            }
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text
                style={
                  styles.addButtonText
                }
              >
                Add Product
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 55,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  backButton: {
    marginRight: 15,
  },

  heading: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  adminBadge: {
    backgroundColor: "#D8A62E",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    marginLeft: 12,
  },

  adminText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  formCard: {
    backgroundColor: "#F8F7FF",
    flex: 1,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 20,
    minHeight: 900,
  },

  imageUpload: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#B9AEFF",
    borderRadius: 22,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
    backgroundColor: "#F4F1FF",
    overflow: "hidden",
  },

  previewImage: {
    width: "100%",
    height: "100%",
  },

  uploadText: {
    color: "#6C63FF",
    marginTop: 12,
    fontWeight: "600",
    fontSize: 15,
  },

  input: {
    backgroundColor: "#ECE9F7",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 16,
    fontSize: 15,
    color: "#333",
  },

  description: {
    backgroundColor: "#ECE9F7",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 16,
    marginBottom: 22,
    height: 130,
    fontSize: 15,
    color: "#333",
  },

  addButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 14,
  },

  addButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});