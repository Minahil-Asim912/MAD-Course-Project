import React, {
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { LinearGradient } from "expo-linear-gradient";

export default function ProductDetailScreen({
  navigation,
  route,
}) {
  const product =
    route?.params?.product;

  const [selectedSize, setSelectedSize] =
    useState("S");

  const [cartCount, setCartCount] =
    useState(0);

  const sizes = [
    "XS",
    "S",
    "M",
    "L",
    "XL",
  ];

  useEffect(() => {
    loadCartCount();

    const unsubscribe =
      navigation.addListener(
        "focus",
        () => {
          loadCartCount();
        }
      );

    return unsubscribe;
  }, []);

  const loadCartCount =
    async () => {
      try {
        const storedCart =
          await AsyncStorage.getItem(
            "cartItems"
          );

        if (storedCart) {
          const parsedCart =
            JSON.parse(
              storedCart
            );

          const total =
            parsedCart.reduce(
              (
                total,
                item
              ) =>
                total +
                item.quantity,
              0
            );

          setCartCount(total);
        } else {
          setCartCount(0);
        }
      } catch (error) {
        console.log(error);
      }
    };

  const addToCart = async () => {
    try {
      const storedCart =
        await AsyncStorage.getItem(
          "cartItems"
        );

      let cart = storedCart
        ? JSON.parse(
            storedCart
          )
        : [];

      const existingIndex =
        cart.findIndex(
          (item) =>
            item.id ===
              product.id &&
            item.size ===
              selectedSize
        );

      const cleanPrice =
        Number(
          String(
            product.price
          )
            .replace("Rs.", "")
            .replace(/,/g, "")
        );

      if (existingIndex !== -1) {
        cart[
          existingIndex
        ].quantity += 1;
      } else {
        const cartItem = {
          id: product.id,
          name: product.name,
          size: selectedSize,
          color:
            product.color ||
            "Pink",
          price: cleanPrice,
          quantity: 1,
          image:
            product.image,
        };

        cart.push(cartItem);
      }

      await AsyncStorage.setItem(
        "cartItems",
        JSON.stringify(cart)
      );

      const total =
        cart.reduce(
          (total, item) =>
            total +
            item.quantity,
          0
        );

      setCartCount(total);

      Alert.alert(
        "Success",
        `${product.name} added to cart`
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Failed to add item to cart"
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >
      <View style={styles.imageSection}>
        <TouchableOpacity
          style={[
            styles.topButton,
            {
              left: 18,
            },
          ]}
          onPress={() =>
            navigation.goBack()
          }
        >
          <Text style={styles.icon}>
            ←
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.topButton,
            {
              right: 18,
            },
          ]}
          onPress={() =>
            navigation.navigate(
              "Cart"
            )
          }
        >
          <Text style={styles.icon}>
            🛒
          </Text>

          {cartCount > 0 && (
            <View
              style={
                styles.cartBadge
              }
            >
              <Text
                style={
                  styles.cartBadgeText
                }
              >
                {cartCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* FIXED IMAGE */}
        <Image
          source={{
            uri: product.image,
          }}
          style={styles.productImage}
          resizeMode="contain"
        />

        <View
          style={
            styles.sliderContainer
          }
        >
          <View
            style={
              styles.activeDot
            }
          />

          <View
            style={styles.dot}
          />

          <View
            style={styles.dot}
          />
        </View>
      </View>

      <View style={styles.detailSection}>
        <Text
          style={styles.productName}
        >
          {product.name}
        </Text>

        <Text
          style={styles.brandText}
        >
          Smart Shop · Premium
          Collection
        </Text>

        <View
          style={styles.priceRow}
        >
          <Text
            style={styles.price}
          >
            Rs.{product.price}
          </Text>
        </View>

        <Text style={styles.label}>
          Select Size
        </Text>

        <View
          style={
            styles.sizeContainer
          }
        >
          {sizes.map(
            (item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.sizeButton,

                  selectedSize ===
                    item &&
                    styles.activeSizeButton,
                ]}
                onPress={() =>
                  setSelectedSize(
                    item
                  )
                }
              >
                <Text
                  style={[
                    styles.sizeText,

                    selectedSize ===
                      item &&
                      styles.activeSizeText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>

        <View
          style={styles.buttonRow}
        >
          <TouchableOpacity
            style={
              styles.cartButton
            }
            onPress={addToCart}
          >
            <Text
              style={
                styles.cartButtonText
              }
            >
              Add to Cart
            </Text>
          </TouchableOpacity>

          <LinearGradient
            colors={[
              "#6C63FF",
              "#5A4FCF",
            ]}
            style={
              styles.buyButton
            }
          >
            <TouchableOpacity>
              <Text
                style={
                  styles.buyButtonText
                }
              >
                Buy Now
              </Text>
            </TouchableOpacity>
          </LinearGradient>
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

  imageSection: {
    height: 360,
    backgroundColor: "#ECEAF8",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },

  topButton: {
    width: 46,
    height: 46,
    borderRadius: 25,
    backgroundColor:
      "rgba(255,255,255,0.85)",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 50,
    zIndex: 10,
  },

  icon: {
    fontSize: 24,
  },

  cartBadge: {
    position: "absolute",
    top: -5,
    right: -2,
    backgroundColor: "#FF4D4D",
    minWidth: 22,
    height: 22,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  cartBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },

  productImage: {
    width: 220,
    height: 220,
  },

  sliderContainer: {
    flexDirection: "row",
    position: "absolute",
    bottom: 15,
  },

  activeDot: {
    width: 28,
    height: 6,
    borderRadius: 10,
    backgroundColor: "#6C63FF",
    marginHorizontal: 4,
  },

  dot: {
    width: 8,
    height: 6,
    borderRadius: 10,
    backgroundColor: "#D3D3D3",
    marginHorizontal: 4,
  },

  detailSection: {
    padding: 25,
  },

  productName: {
    fontSize: 30,
    fontWeight: "bold",
  },

  brandText: {
    color: "#777",
    marginTop: 10,
  },

  priceRow: {
    marginTop: 20,
  },

  price: {
    color: "#6C63FF",
    fontSize: 24,
    fontWeight: "bold",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 28,
    marginBottom: 15,
  },

  sizeContainer: {
    flexDirection: "row",
    justifyContent:
      "space-between",
  },

  sizeButton: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },

  activeSizeButton: {
    backgroundColor: "#6C63FF",
  },

  sizeText: {
    fontWeight: "600",
  },

  activeSizeText: {
    color: "#fff",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    marginTop: 40,
  },

  cartButton: {
    width: "46%",
    borderWidth: 2,
    borderColor: "#6C63FF",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    height: 58,
  },

  cartButtonText: {
    color: "#6C63FF",
    fontWeight: "bold",
    fontSize: 16,
  },

  buyButton: {
    width: "46%",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    height: 58,
  },

  buyButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});