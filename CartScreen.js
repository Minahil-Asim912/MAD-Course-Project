// CartScreen.js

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
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { LinearGradient } from "expo-linear-gradient";

export default function CartScreen({
  navigation,
}) {
  const [cartItems, setCartItems] =
    useState([]);

  useEffect(() => {
    const unsubscribe =
      navigation.addListener(
        "focus",
        () => {
          loadCartItems();
        }
      );

    return unsubscribe;
  }, [navigation]);

  // LOAD CART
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
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // SAVE CART
  const saveCartItems = async (
    updatedCart
  ) => {
    try {
      setCartItems(updatedCart);

      await AsyncStorage.setItem(
        "cartItems",
        JSON.stringify(updatedCart)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // INCREASE QTY
  const increaseQuantity = (
    id,
    size
  ) => {
    const updatedCart =
      cartItems.map((item) =>
        item.id === id &&
        item.size === size
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      );

    saveCartItems(updatedCart);
  };

  // DECREASE QTY
  const decreaseQuantity = (
    id,
    size
  ) => {
    const updatedCart =
      cartItems.map((item) =>
        item.id === id &&
        item.size === size &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      );

    saveCartItems(updatedCart);
  };

  // DELETE ITEM
  const deleteItem = (
    id,
    size
  ) => {
    const updatedCart =
      cartItems.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size
          )
      );

    saveCartItems(updatedCart);
  };

  // TOTAL ITEMS
  const totalItems =
    cartItems.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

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

          <Text style={styles.heading}>
            My Cart
          </Text>

          <View style={styles.itemBadge}>
            <Text
              style={styles.badgeText}
            >
              {totalItems} items
            </Text>
          </View>
        </View>

        {/* CONTENT */}
        <View
          style={styles.contentContainer}
        >
          {cartItems.length ===
          0 ? (
            <View
              style={
                styles.emptyContainer
              }
            >
              <Text
                style={
                  styles.emptyEmoji
                }
              >
                🛒
              </Text>

              <Text
                style={
                  styles.emptyTitle
                }
              >
                Your Cart is Empty
              </Text>

              <Text
                style={
                  styles.emptyText
                }
              >
                Add products to cart
                to see them here
              </Text>
            </View>
          ) : (
            <>
              {/* ITEMS */}
              {cartItems.map(
                (item, index) => (
                  <View
                    key={index}
                    style={
                      styles.cartCard
                    }
                  >
                    <View
                      style={
                        styles.row
                      }
                    >
                      {/* IMAGE */}
                      <View
                        style={
                          styles.imageBox
                        }
                      >
                        <Image
                          source={{
                            uri:
                              item.image,
                          }}
                          style={
                            styles.productImage
                          }
                          resizeMode="contain"
                        />
                      </View>

                      {/* DETAILS */}
                      <View
                        style={
                          styles.details
                        }
                      >
                        <View
                          style={
                            styles.topRow
                          }
                        >
                          <Text
                            style={
                              styles.productName
                            }
                          >
                            {
                              item.name
                            }

                            {item.size !==
                              "" &&
                              ` · ${item.size}`}

                            {" · "}

                            {
                              item.color
                            }
                          </Text>

                          <TouchableOpacity
                            activeOpacity={
                              0.7
                            }
                            style={
                              styles.deleteButton
                            }
                            onPress={() =>
                              deleteItem(
                                item.id,
                                item.size
                              )
                            }
                          >
                            <Text
                              style={
                                styles.deleteIcon
                              }
                            >
                              🗑
                            </Text>
                          </TouchableOpacity>
                        </View>

                        {/* PRICE */}
                        <Text
                          style={
                            styles.price
                          }
                        >
                          Rs.
                          {item.price.toLocaleString()}
                        </Text>

                        {/* QUANTITY */}
                        <View
                          style={
                            styles.quantityContainer
                          }
                        >
                          <TouchableOpacity
                            style={
                              styles.quantityButton
                            }
                            onPress={() =>
                              decreaseQuantity(
                                item.id,
                                item.size
                              )
                            }
                          >
                            <Text
                              style={
                                styles.quantityButtonText
                              }
                            >
                              −
                            </Text>
                          </TouchableOpacity>

                          <Text
                            style={
                              styles.quantityText
                            }
                          >
                            {
                              item.quantity
                            }
                          </Text>

                          <TouchableOpacity
                            style={
                              styles.quantityButton
                            }
                            onPress={() =>
                              increaseQuantity(
                                item.id,
                                item.size
                              )
                            }
                          >
                            <Text
                              style={
                                styles.quantityButtonText
                              }
                            >
                              +
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                )
              )}

              {/* SUMMARY */}
              <View
                style={
                  styles.summaryCard
                }
              >
                <View
                  style={
                    styles.summaryRow
                  }
                >
                  <Text
                    style={
                      styles.summaryLabel
                    }
                  >
                    Subtotal
                  </Text>

                  <Text
                    style={
                      styles.summaryValue
                    }
                  >
                    Rs.
                    {subtotal.toLocaleString()}
                  </Text>
                </View>

                <View
                  style={
                    styles.summaryRow
                  }
                >
                  <Text
                    style={
                      styles.summaryLabel
                    }
                  >
                    Delivery
                  </Text>

                  <Text
                    style={[
                      styles.summaryValue,
                      {
                        color:
                          "green",
                      },
                    ]}
                  >
                    Free
                  </Text>
                </View>

                <View
                  style={
                    styles.summaryRow
                  }
                >
                  <Text
                    style={
                      styles.summaryLabel
                    }
                  >
                    Discount
                  </Text>

                  <Text
                    style={[
                      styles.summaryValue,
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
                  style={
                    styles.divider
                  }
                ></View>

                <View
                  style={
                    styles.summaryRow
                  }
                >
                  <Text
                    style={
                      styles.totalLabel
                    }
                  >
                    Total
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

              {/* CHECKOUT */}
              <TouchableOpacity
                style={
                  styles.checkoutButton
                }
                onPress={() =>
                  navigation.navigate(
                    "Checkout"
                  )
                }
              >
                <Text
                  style={
                    styles.checkoutButtonText
                  }
                >
                  Proceed to
                  Checkout →
                </Text>
              </TouchableOpacity>
            </>
          )}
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
    justifyContent:
      "space-between",
    alignItems: "center",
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

  itemBadge: {
    backgroundColor:
      "rgba(255,255,255,0.25)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },

  contentContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 18,
    minHeight: "100%",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 120,
  },

  emptyEmoji: {
    fontSize: 70,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    marginTop: 20,
  },

  emptyText: {
    color: "#777",
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },

  cartCard: {
    backgroundColor: "#FAF8FF",
    borderRadius: 22,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#EEE7FF",
  },

  row: {
    flexDirection: "row",
  },

  imageBox: {
    width: 90,
    height: 90,
    backgroundColor: "#F1EEFF",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  productImage: {
    width: 80,
    height: 80,
  },

  details: {
    flex: 1,
    marginLeft: 14,
    justifyContent:
      "space-between",
  },

  topRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "flex-start",
  },

  productName: {
    color: "#222",
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
    marginRight: 10,
  },

  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF0F0",
  },

  deleteIcon: {
    fontSize: 18,
  },

  price: {
    color: "#6C63FF",
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 10,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: "#F1EEFF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  quantityButtonText: {
    color: "#6C63FF",
    fontSize: 18,
    fontWeight: "bold",
  },

  quantityText: {
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },

  summaryCard: {
    backgroundColor: "#FAF8FF",
    borderRadius: 24,
    padding: 18,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#EEE7FF",
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    marginBottom: 14,
  },

  summaryLabel: {
    color: "#777",
    fontSize: 16,
  },

  summaryValue: {
    color: "#444",
    fontSize: 16,
    fontWeight: "500",
  },

  divider: {
    height: 1,
    backgroundColor: "#E8E8E8",
    marginVertical: 6,
  },

  totalLabel: {
    color: "#111",
    fontSize: 22,
    fontWeight: "bold",
  },

  totalValue: {
    color: "#111",
    fontSize: 24,
    fontWeight: "bold",
  },

  checkoutButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 18,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 40,
  },

  checkoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});