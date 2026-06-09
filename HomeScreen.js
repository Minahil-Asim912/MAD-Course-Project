// HomeScreen.js

import React, {
  useEffect,
  useState,
  useContext,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  auth,
  db,
} from "../firebaseConfig";

import { AuthContext } from "../context/AuthContext";

export default function HomeScreen({
  navigation,
}) {

  const { isAdmin } =
    useContext(AuthContext);

  const [userName, setUserName] =
    useState("User");

  // FETCH LOGGED IN USER

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (currentUser) => {

          if (!currentUser) {

            setUserName("User");

            return;

          }

          try {

            console.log(
              "CURRENT UID:",
              currentUser.uid
            );

            const userRef = doc(
              db,
              "users",
              currentUser.uid
            );

            const userSnap =
              await getDoc(userRef);

            // USER EXISTS

            if (
              userSnap.exists()
            ) {

              const userData =
                userSnap.data();

              console.log(
                "USER DATA:",
                userData
              );

              setUserName(
                userData.name
              );

            }

            // USER NOT FOUND

            else {

              console.log(
                "User document not found"
              );

              setUserName("User");

            }

          } catch (error) {

            console.log(
              "HOME ERROR:",
              error
            );

            setUserName("User");

          }

        }
      );

    return () => unsubscribe();

  }, []);

  // LOGOUT

  const handleLogout =
    async () => {

      try {

        await signOut(auth);

        navigation.reset({
          index: 0,

          routes: [
            {
              name: "Login",
            },
          ],
        });

      } catch (error) {

        console.log(error);

        Alert.alert(
          "Error",
          "Logout Failed"
        );

      }

    };

  // CATEGORIES

  const categories = [
    {
      name: "Women",

      image: require("../assets/women.png"),

      screen: "Female",
    },

    {
      name: "Men",

      image: require("../assets/men.png"),

      screen: "Male",
    },

    {
      name: "Fragrance",

      image: require("../assets/fragrance.png"),

      screen: "Fragrance",
    },

    {
      name: "Sale",

      image: require("../assets/sale.png"),

      screen: "Sale",
    },
  ];

  // FEATURED PRODUCTS

  const featuredProducts = [
    {
      name: "Summer Dress",

      price: "Rs.2499",

      oldPrice: "Rs.3999",

      image: require("../assets/dress1.png"),
    },

    {
      name: "Formal Shirt",

      price: "Rs.1799",

      oldPrice: "Rs.2599",

      image: require("../assets/shirt1.png"),
    },

    {
      name: "Winter Hoodie",

      price: "Rs.3499",

      oldPrice: "Rs.4999",

      image: require("../assets/shirt2.png"),
    },

    {
      name: "Luxury Perfume",

      price: "Rs.5999",

      oldPrice: "Rs.7999",

      image: require("../assets/perfume1.png"),
    },
  ];

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >

      {/* HEADER */}

      <LinearGradient
        colors={[
          "#6C63FF",
          "#5A4FCF",
        ]}
        style={styles.header}
      >

        {/* CART */}

        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() =>
            navigation.navigate("Cart")
          }
        >
          <Text style={styles.cartText}>
            🛒
          </Text>
        </TouchableOpacity>

        {/* LOGOUT */}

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

        {/* GREETING */}

        <Text style={styles.greeting}>
          Good Morning ✨
        </Text>

        {/* USER NAME */}

        <Text
          style={styles.name}
          numberOfLines={2}
        >
          {userName}
        </Text>

        {/* ADMIN */}

        {isAdmin && (
          <Text style={styles.admin}>
            Admin Mode Enabled
          </Text>
        )}

      </LinearGradient>

      {/* SEARCH */}

      <View
        style={styles.searchContainer}
      >

        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#999"
          style={styles.search}
        />

      </View>

      {/* BANNER */}

      <LinearGradient
        colors={[
          "#7B6EFF",
          "#6C63FF",
        ]}
        style={styles.banner}
      >

        <Text style={styles.sale}>
          Summer Sale 2026
        </Text>

        <Text
          style={styles.discount}
        >
          Up to 50% OFF
        </Text>

        <Text style={styles.shopNow}>
          Shop Now →
        </Text>

      </LinearGradient>

      {/* CATEGORIES */}

      <View style={styles.section}>

        <Text style={styles.heading}>
          Categories
        </Text>

        <View
          style={styles.categoryRow}
        >

          {categories.map(
            (item, index) => (

              <TouchableOpacity
                key={index}
                style={
                  styles.categoryWrapper
                }
                onPress={() =>
                  navigation.navigate(
                    item.screen
                  )
                }
              >

                <View
                  style={
                    styles.categoryCard
                  }
                >

                  <Image
                    source={item.image}
                    style={
                      styles.categoryImage
                    }
                    resizeMode="contain"
                  />

                </View>

                <Text
                  style={
                    styles.categoryText
                  }
                >
                  {item.name}
                </Text>

              </TouchableOpacity>

            )
          )}

        </View>

      </View>

      {/* FEATURED */}

      <View style={styles.section}>

        <View
          style={styles.rowBetween}
        >

          <Text style={styles.heading}>
            Featured
          </Text>

          <Text style={styles.seeAll}>
            See all
          </Text>

        </View>

        <View
          style={
            styles.productsContainer
          }
        >

          {featuredProducts.map(
            (item, index) => (

              <TouchableOpacity
                key={index}
                style={
                  styles.productCard
                }
              >

                <Image
                  source={item.image}
                  style={
                    styles.productImage
                  }
                  resizeMode="cover"
                />

                <View
                  style={
                    styles.productInfo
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
                    {item.price}
                  </Text>

                  <Text
                    style={
                      styles.oldPrice
                    }
                  >
                    {item.oldPrice}
                  </Text>

                </View>

              </TouchableOpacity>

            )
          )}

        </View>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // HEADER

  header: {
    minHeight: 250,
    paddingTop: 80,
    paddingHorizontal: 25,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  cartIcon: {
    position: "absolute",
    top: 70,
    right: 25,
    zIndex: 10,
  },

  cartText: {
    fontSize: 28,
  },

  logoutButton: {
    position: "absolute",
    top: 72,
    right: 80,
    backgroundColor:
      "rgba(255,255,255,0.2)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    zIndex: 10,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  greeting: {
    color: "#fff",
    fontSize: 18,
  },

  name: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 10,
    width: "80%",
  },

  admin: {
    color: "#FFD700",
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 14,
  },

  // SEARCH

  searchContainer: {
    marginTop: -25,
    paddingHorizontal: 20,
  },

  search: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    elevation: 5,
    fontSize: 15,
  },

  // BANNER

  banner: {
    margin: 20,
    padding: 25,
    borderRadius: 25,
  },

  sale: {
    color: "#fff",
    fontSize: 18,
  },

  discount: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
    marginVertical: 10,
  },

  shopNow: {
    color: "#FFD700",
    fontWeight: "bold",
    fontSize: 20,
  },

  // SECTION

  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  // CATEGORY

  categoryRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
  },

  categoryWrapper: {
    alignItems: "center",
  },

  categoryCard: {
    backgroundColor: "#F3F0FF",
    width: 75,
    height: 75,
    borderRadius: 18,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  categoryImage: {
    width: "70%",
    height: "70%",
  },

  categoryText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "bold",
  },

  // FEATURED

  rowBetween: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  seeAll: {
    color: "#6C63FF",
    fontWeight: "bold",
    fontSize: 16,
  },

  productsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent:
      "space-between",
  },

  productCard: {
    width: "48%",
    backgroundColor: "#F8F8F8",
    borderRadius: 22,
    marginBottom: 18,
    overflow: "hidden",
  },

  productImage: {
    width: "80%",
    height: 140,
    alignSelf: "center",
    marginTop: 10,
  },

  productInfo: {
    padding: 14,
  },

  productName: {
    fontWeight: "bold",
    fontSize: 15,
  },

  price: {
    color: "#6C63FF",
    fontWeight: "bold",
    marginTop: 8,
    fontSize: 16,
  },

  oldPrice: {
    color: "#999",
    textDecorationLine:
      "line-through",
    marginTop: 4,
  },

});