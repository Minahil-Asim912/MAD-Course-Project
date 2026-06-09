// AdminScreen.js

import React, {
  useEffect,
  useState,
} from "react";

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

import { LinearGradient } from "expo-linear-gradient";

import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

import {
  signOut,
} from "firebase/auth";

import {
  db,
  auth,
} from "../firebaseConfig";

export default function AdminScreen({
  navigation,
}) {

  const [search, setSearch] =
    useState("");

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    const unsubscribe =
      onSnapshot(
        collection(db, "products"),
        (snapshot) => {

          const list = [];

          snapshot.forEach((doc) => {

            list.push({
              id: doc.id,
              ...doc.data(),
            });

          });

          setProducts(list);

        }
      );

    return () => unsubscribe();

  }, []);

  const handleLogout =
    async () => {

      try {

        await signOut(auth);

        navigation.replace(
          "Login"
        );

      } catch (error) {

        console.log(error);

      }

    };

  const deleteProduct = async (
    id
  ) => {

    Alert.alert(
      "Delete Product",
      "Are you sure?",
      [
        {
          text: "Cancel",
        },

        {
          text: "Delete",

          onPress: async () => {

            await deleteDoc(
              doc(
                db,
                "products",
                id
              )
            );

          },
        },
      ]
    );

  };

  const filteredProducts =
    products.filter((item) =>
      item.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <LinearGradient
      colors={[
        "#6C63FF",
        "#5A4FCF",
      ]}
      style={styles.container}
    >

      <View style={styles.header}>

        <View style={styles.headerRow}>

          <View style={styles.leftHeader}>

            <Text style={styles.heading}>
              Products
            </Text>

            <View
              style={styles.adminBadge}
            >
              <Text
                style={styles.adminText}
              >
                Admin
              </Text>
            </View>

          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text
              style={styles.logoutText}
            >
              Logout
            </Text>
          </TouchableOpacity>

        </View>

        <TextInput
          placeholder="Search..."
          placeholderTextColor="#E5DEFF"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />

      </View>

      <View
        style={styles.contentContainer}
      >

        <ScrollView
          showsVerticalScrollIndicator={
            false
          }
        >

          <View
            style={
              styles.productContainer
            }
          >

            {filteredProducts.map(
              (item) => (

                <View
                  key={item.id}
                  style={
                    styles.productCard
                  }
                >

                  <View
                    style={
                      styles.imageContainer
                    }
                  >

                    <Image
                      source={{
                        uri: item.image,
                      }}
                      style={
                        styles.productImage
                      }
                      resizeMode="contain"
                    />

                  </View>

                  <View
                    style={
                      styles.infoSection
                    }
                  >

                    <Text
                      style={
                        styles.productName
                      }
                    >
                      {item.name}
                    </Text>

                    <Text
                      style={styles.price}
                    >
                      Rs.{item.price}
                    </Text>

                    <Text
                      style={
                        styles.category
                      }
                    >
                      {
                        item.mainCategory
                      }
                    </Text>

                    <View
                      style={
                        styles.buttonRow
                      }
                    >

                      <TouchableOpacity
                        style={
                          styles.editButton
                        }
                        onPress={() =>
                          navigation.navigate(
                            "EditProduct",
                            {
                              product:
                                item,
                            }
                          )
                        }
                      >
                        <Text
                          style={
                            styles.editButtonText
                          }
                        >
                          Edit
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={
                          styles.deleteButton
                        }
                        onPress={() =>
                          deleteProduct(
                            item.id
                          )
                        }
                      >
                        <Text
                          style={
                            styles.deleteButtonText
                          }
                        >
                          Del
                        </Text>
                      </TouchableOpacity>

                    </View>

                  </View>

                </View>

              )
            )}

          </View>

        </ScrollView>

        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() =>
            navigation.navigate(
              "AddProduct"
            )
          }
        >
          <Text style={styles.plusText}>
            +
          </Text>
        </TouchableOpacity>

      </View>

    </LinearGradient>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingTop: 55,
  },

  header: {
    paddingHorizontal: 20,
    marginBottom: 18,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  heading: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  adminBadge: {
    backgroundColor: "#D8A62E",
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    marginLeft: 12,
  },

  adminText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  logoutButton: {
    backgroundColor:
      "rgba(255,255,255,0.20)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },

  searchInput: {
    backgroundColor:
      "rgba(255,255,255,0.18)",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    color: "#fff",
    fontSize: 15,
  },

  contentContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingTop: 18,
    paddingHorizontal: 16,
  },

  productContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent:
      "space-between",
  },

  productCard: {
    width: "48%",
    backgroundColor: "#F6F3FF",
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ECE4FF",
    marginBottom: 16,
  },

  imageContainer: {
    height: 160,
    justifyContent: "center",
    alignItems: "center",
  },

  productImage: {
    width: 90,
    height: 90,
  },

  infoSection: {
    backgroundColor: "#fff",
    padding: 12,
  },

  productName: {
    color: "#222",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  price: {
    color: "#6C63FF",
    fontSize: 22,
    fontWeight: "bold",
  },

  category: {
    color: "#777",
    marginTop: 5,
    marginBottom: 12,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
  },

  editButton: {
    backgroundColor: "#EEE8FF",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 12,
  },

  editButtonText: {
    color: "#6C63FF",
    fontWeight: "600",
    fontSize: 12,
  },

  deleteButton: {
    backgroundColor: "#FFEAEA",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 12,
  },

  deleteButtonText: {
    color: "#E74C3C",
    fontWeight: "600",
    fontSize: 12,
  },

  floatingButton: {
    position: "absolute",
    right: 22,
    bottom: 35,
    width: 65,
    height: 65,
    borderRadius: 40,
    backgroundColor: "#D8A62E",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  plusText: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "bold",
    marginTop: -4,
  },

});