// FragranceProductScreen.js

import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebaseConfig";

export default function FragranceProductScreen({
  navigation,
}) {
  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");

  const [searchText, setSearchText] =
    useState("");

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH FRAGRANCE PRODUCTS

  useEffect(() => {
    setLoading(true);

    const unsubscribe = onSnapshot(
      collection(db, "products"),

      (snapshot) => {
        const list = [];

        snapshot.forEach((docItem) => {
          const data = docItem.data();

          // REMOVE EXTRA SPACES

          const mainCategory =
            data.mainCategory
              ?.trim();

          // ONLY FRAGRANCE PRODUCTS

          if (
            mainCategory ===
            "Fragrance"
          ) {
            list.push({
              id: docItem.id,
              ...data,
            });
          }
        });

        setProducts(list);

        setLoading(false);
      },

      (error) => {
        console.log(
          "FRAGRANCE ERROR:",
          error
        );

        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // CATEGORIES

  const categories = [
    "All",
    "Summer",
    "Winter",
    "Sale",
  ];

  // FILTER PRODUCTS

  const filteredProducts = products.filter(
    (item) => {
      // CATEGORY FILTER

      const matchCategory =
        selectedCategory === "All"
          ? true
          : item.category
              ?.trim()
              .toLowerCase() ===
            selectedCategory.toLowerCase();

      // SEARCH FILTER

      const matchSearch = item.name
        ?.toLowerCase()
        .includes(
          searchText.toLowerCase()
        );

      return (
        matchCategory && matchSearch
      );
    }
  );

  return (
    <LinearGradient
      colors={["#6C63FF", "#5A4FCF"]}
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
            style={styles.backButton}
            onPress={() =>
              navigation.navigate(
                "Home"
              )
            }
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.heading}>
            Fragrance Collection
          </Text>

          <TextInput
            placeholder="Search products..."
            placeholderTextColor="#ddd"
            style={styles.searchInput}
            value={searchText}
            onChangeText={
              setSearchText
            }
          />
        </View>

        {/* CATEGORY BUTTONS */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          style={
            styles.categoryContainer
          }
        >
          {categories.map(
            (item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryButton,

                  selectedCategory ===
                    item &&
                    styles.activeCategory,
                ]}
                onPress={() =>
                  setSelectedCategory(
                    item
                  )
                }
              >
                <Text
                  style={[
                    styles.categoryText,

                    selectedCategory ===
                      item &&
                      styles.activeCategoryText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        {/* PRODUCTS */}

        <View
          style={
            styles.productsContainer
          }
        >
          {loading ? (
            <ActivityIndicator
              size="large"
              color="#fff"
            />
          ) : filteredProducts.length >
            0 ? (
            filteredProducts.map(
              (item) => (
                <TouchableOpacity
                  key={item.id}
                  style={
                    styles.productCard
                  }
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate(
                      "Detail",
                      {
                        product: item,
                      }
                    )
                  }
                >
                  {/* DISCOUNT */}

                  {item.discount ? (
                    <View
                      style={
                        styles.discountBadge
                      }
                    >
                      <Text
                        style={
                          styles.discountText
                        }
                      >
                        {
                          item.discount
                        }
                      </Text>
                    </View>
                  ) : null}

                  {/* IMAGE */}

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

                  {/* INFO */}

                  <View
                    style={
                      styles.infoContainer
                    }
                  >
                    <Text
                      style={
                        styles.productName
                      }
                    >
                      {item.name}
                    </Text>

                    <View
                      style={
                        styles.priceRow
                      }
                    >
                      <Text
                        style={
                          styles.price
                        }
                      >
                        Rs.
                        {item.price}
                      </Text>

                      {item.oldPrice ? (
                        <Text
                          style={
                            styles.oldPrice
                          }
                        >
                          Rs.
                          {
                            item.oldPrice
                          }
                        </Text>
                      ) : null}
                    </View>

                    <TouchableOpacity
                      style={
                        styles.cartButton
                      }
                      onPress={() =>
                        navigation.navigate(
                          "Detail",
                          {
                            product:
                              item,
                          }
                        )
                      }
                    >
                      <Text
                        style={
                          styles.cartButtonText
                        }
                      >
                        View Details
                      </Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              )
            )
          ) : (
            <View
              style={
                styles.emptyContainer
              }
            >
              <Text
                style={
                  styles.emptyText
                }
              >
                No products found
              </Text>
            </View>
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
    paddingHorizontal: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor:
      "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor:
      "rgba(255,255,255,0.18)",
    padding: 14,
    borderRadius: 15,
    color: "#fff",
    fontSize: 14,
  },

  categoryContainer: {
    marginTop: 20,
    marginBottom: 15,
    paddingLeft: 20,
  },

  categoryButton: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 10,
    height: 38,
  },

  activeCategory: {
    backgroundColor: "#6C63FF",
  },

  categoryText: {
    color: "#555",
    fontWeight: "600",
    fontSize: 12,
  },

  activeCategoryText: {
    color: "#fff",
  },

  productsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent:
      "space-between",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  productCard: {
    width: "48%",
    backgroundColor: "#F4F1FF",
    borderRadius: 20,
    marginBottom: 18,
    overflow: "hidden",
  },

  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#FF5C5C",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    zIndex: 10,
  },

  discountText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },

  imageContainer: {
    height: 130,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F1FF",
  },

  productImage: {
    width: "90%",
    height: "90%",
  },

  infoContainer: {
    backgroundColor: "#fff",
    padding: 12,
  },

  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  price: {
    color: "#6C63FF",
    fontWeight: "bold",
    fontSize: 14,
  },

  oldPrice: {
    color: "#999",
    marginLeft: 6,
    textDecorationLine:
      "line-through",
    fontSize: 11,
  },

  cartButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  cartButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  emptyContainer: {
    width: "100%",
    marginTop: 60,
    alignItems: "center",
  },

  emptyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});