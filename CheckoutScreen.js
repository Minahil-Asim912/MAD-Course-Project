// CheckoutScreen.js

import React, {
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { LinearGradient } from "expo-linear-gradient";

export default function CheckoutScreen({
  navigation,
}) {
  const [name, setName] = useState(
    ""
  );

  const [phone, setPhone] = useState(
    ""
  );

  const [address, setAddress] = useState(
    ""
  );

  const [cartItems, setCartItems] =
    useState([]);

  useEffect(() => {
    loadCartItems();
  }, []);

  // LOAD CART ITEMS
  const loadCartItems = async () => {
    try {
      const storedCart =
        await AsyncStorage.getItem(
          "cartItems"
        );

      if (storedCart) {
        setCartItems(
          JSON.parse(storedCart)
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  // SUBTOTAL
  const subtotal =
    cartItems.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );

  // DISCOUNT
  const discount =
    cartItems.length > 0
      ? 400
      : 0;

  // TOTAL
  const total =
    subtotal - discount;

  const handlePlaceOrder =
  async () => {

    if (
      !name ||
      !phone ||
      !address
    ) {
      Alert.alert(
        "Missing Details",
        "Please fill all fields"
      );
      return;
    }

    navigation.navigate(
      "Order",
      {
        name,
        phone,
        address,
        cartItems,
        subtotal,
        discount,
        total,
      }
    );

    await AsyncStorage.removeItem(
      "cartItems"
    );
  };

  return (
    <LinearGradient
      colors={["#6C63FF", "#5A4FCF"]}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              navigation.goBack()
            }
          >
            <Text style={styles.backText}>
              ←
            </Text>
          </TouchableOpacity>

          {/* TITLE */}
          <Text style={styles.heading}>
            Checkout
          </Text>

          <View
            style={{ width: 42 }}
          />
        </View>

        {/* CONTENT */}
        <View
          style={styles.contentContainer}
        >
          {/* DELIVERY CARD */}
          <View
            style={styles.deliveryCard}
          >
            <Text
              style={styles.sectionTitle}
            >
              Delivery Details
            </Text>

            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Full Name"
              placeholderTextColor="#888"
            />

            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Phone Number"
              placeholderTextColor="#888"
            />

            <TextInput
              style={[
                styles.input,
                {
                  height: 90,
                },
              ]}
              value={address}
              onChangeText={setAddress}
              placeholder="Address"
              placeholderTextColor="#888"
              multiline
            />
          </View>

          {/* INVOICE CARD */}
          <View
            style={styles.invoiceCard}
          >
            <Text
              style={styles.invoiceId}
            >
              Invoice #
              SS-20250512
            </Text>

            {/* PRODUCTS */}
            {cartItems.map(
              (item, index) => (
                <View
                  key={index}
                  style={
                    styles.invoiceRow
                  }
                >
                  <Text
                    style={
                      styles.itemText
                    }
                  >
                    {item.name} ×{" "}
                    {
                      item.quantity
                    }
                  </Text>

                  <Text
                    style={
                      styles.itemPrice
                    }
                  >
                    Rs.
                    {(
                      item.price *
                      item.quantity
                    ).toLocaleString()}
                  </Text>
                </View>
              )
            )}

            {/* DELIVERY */}
            <View
              style={styles.invoiceRow}
            >
              <Text
                style={styles.itemText}
              >
                Delivery
              </Text>

              <Text
                style={[
                  styles.itemPrice,
                  {
                    color: "green",
                  },
                ]}
              >
                Free
              </Text>
            </View>

            {/* DISCOUNT */}
            <View
              style={styles.invoiceRow}
            >
              <Text
                style={styles.itemText}
              >
                Discount
              </Text>

              <Text
                style={[
                  styles.itemPrice,
                  {
                    color:
                      "#E74C3C",
                  },
                ]}
              >
                - Rs.
                {discount.toLocaleString()}
              </Text>
            </View>

            <View
              style={styles.divider}
            />

            {/* TOTAL */}
            <View
              style={styles.totalRow}
            >
              <Text
                style={
                  styles.totalLabel
                }
              >
                Total Amount
              </Text>

              <Text
                style={
                  styles.totalValue
                }
              >
                Rs.
                {total.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* BUTTON */}
          <TouchableOpacity
            style={styles.orderButton}
            onPress={
              handlePlaceOrder
            }
          >
            <Text
              style={
                styles.orderButtonText
              }
            >
              Place Order Securely
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent:
      "space-between",
    paddingHorizontal: 22,
    marginBottom: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor:
      "rgba(255,255,255,0.20)",
    justifyContent: "center",
    alignItems: "center",
  },

  backText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: -2,
  },

  heading: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  contentContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 18,
    minHeight: "100%",
  },

  deliveryCard: {
    backgroundColor: "#FAF8FF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E9E1FF",
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 18,
  },

  input: {
    backgroundColor: "#F1EEFF",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 15,
    color: "#333",
    marginBottom: 14,
  },

  invoiceCard: {
    backgroundColor: "#F4F0FF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#DDD2FF",
  },

  invoiceId: {
    color: "#6C63FF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 18,
  },

  invoiceRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    marginBottom: 14,
  },

  itemText: {
    color: "#444",
    fontSize: 15,
    flex: 1,
    marginRight: 10,
  },

  itemPrice: {
    color: "#333",
    fontSize: 15,
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#D8D0F5",
    marginVertical: 14,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  totalLabel: {
    color: "#6C63FF",
    fontSize: 24,
    fontWeight: "bold",
    flex: 1,
  },

  totalValue: {
    color: "#6C63FF",
    fontSize: 26,
    fontWeight: "bold",
  },

  orderButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 20,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  orderButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});