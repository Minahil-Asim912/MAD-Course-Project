// OrderScreen.js

import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function OrderScreen({
  route,
  navigation,
}) {
  const {
    name,
    phone,
    address,
    cartItems,
    subtotal,
    discount,
    total,
  } = route.params;

  return (
    <LinearGradient
      colors={["#6C63FF", "#5A4FCF"]}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              navigation.navigate("Home")
            }
          >
            <Text style={styles.backText}>
              ←
            </Text>
          </TouchableOpacity>

          <Text style={styles.heading}>
            Order Invoice
          </Text>

          <View style={{ width: 42 }} />
        </View>

        {/* MAIN CONTENT */}
        <View style={styles.contentContainer}>
          {/* SUCCESS */}
          <View style={styles.successBox}>
            <Text style={styles.successIcon}>
              ✅
            </Text>

            <Text style={styles.successTitle}>
              Order Placed Successfully
            </Text>

            <Text style={styles.successSub}>
              Your order invoice is ready
            </Text>
          </View>

          {/* CUSTOMER DETAILS */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Customer Details
            </Text>

            <View style={styles.detailRow}>
              <Text style={styles.label}>
                Name:
              </Text>

              <Text style={styles.value}>
                {name}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>
                Contact:
              </Text>

              <Text style={styles.value}>
                {phone}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>
                Address:
              </Text>

              <Text style={styles.value}>
                {address}
              </Text>
            </View>
          </View>

          {/* INVOICE */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Invoice Summary
            </Text>

            <Text style={styles.invoiceId}>
              Invoice #INV-2026
            </Text>

            {/* ITEMS */}
            {cartItems.map(
              (item, index) => (
                <View
                  key={index}
                  style={styles.itemRow}
                >
                  <View>
                    <Text
                      style={
                        styles.itemName
                      }
                    >
                      {item.name}
                    </Text>

                    <Text
                      style={
                        styles.itemQty
                      }
                    >
                      Qty:{" "}
                      {item.quantity}
                    </Text>
                  </View>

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

            {/* DIVIDER */}
            <View style={styles.divider} />

            {/* SUBTOTAL */}
            <View style={styles.billRow}>
              <Text style={styles.billText}>
                Subtotal
              </Text>

              <Text style={styles.billValue}>
                Rs.
                {subtotal.toLocaleString()}
              </Text>
            </View>

            {/* DISCOUNT */}
            <View style={styles.billRow}>
              <Text style={styles.billText}>
                Discount
              </Text>

              <Text
                style={[
                  styles.billValue,
                  {
                    color: "#E74C3C",
                  },
                ]}
              >
                - Rs.
                {discount.toLocaleString()}
              </Text>
            </View>

            {/* DELIVERY */}
            <View style={styles.billRow}>
              <Text style={styles.billText}>
                Delivery
              </Text>

              <Text
                style={[
                  styles.billValue,
                  {
                    color: "green",
                  },
                ]}
              >
                Free
              </Text>
            </View>

            <View style={styles.divider} />

            {/* TOTAL */}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Total
              </Text>

              <Text style={styles.totalValue}>
                Rs.
                {total.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* HOME BUTTON */}
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() =>
              navigation.navigate("Home")
            }
          >
            <Text
              style={styles.homeButtonText}
            >
              Back To Home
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
  },

  heading: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  contentContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 18,
    minHeight: "100%",
  },

  successBox: {
    alignItems: "center",
    marginBottom: 24,
  },

  successIcon: {
    fontSize: 60,
    marginBottom: 10,
  },

  successTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },

  successSub: {
    color: "#666",
    marginTop: 5,
    fontSize: 15,
  },

  card: {
    backgroundColor: "#F7F4FF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E6DDFF",
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6C63FF",
    marginBottom: 18,
  },

  detailRow: {
    marginBottom: 14,
  },

  label: {
    color: "#777",
    fontSize: 14,
    marginBottom: 4,
  },

  value: {
    color: "#222",
    fontSize: 16,
    fontWeight: "600",
  },

  invoiceId: {
    color: "#888",
    marginBottom: 18,
    fontSize: 15,
  },

  itemRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  itemName: {
    color: "#222",
    fontSize: 15,
    fontWeight: "600",
  },

  itemQty: {
    color: "#777",
    fontSize: 13,
    marginTop: 4,
  },

  itemPrice: {
    color: "#6C63FF",
    fontWeight: "bold",
    fontSize: 15,
  },

  divider: {
    height: 1,
    backgroundColor: "#DDD",
    marginVertical: 14,
  },

  billRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    marginBottom: 12,
  },

  billText: {
    color: "#555",
    fontSize: 15,
  },

  billValue: {
    color: "#222",
    fontWeight: "600",
    fontSize: 15,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: 8,
  },

  totalLabel: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6C63FF",
  },

  totalValue: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6C63FF",
  },

  homeButton: {
    backgroundColor: "#6C63FF",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  homeButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});