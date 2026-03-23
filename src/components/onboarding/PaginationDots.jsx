import React from "react";
import { View, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

/**
 * PaginationDots
 * Props:
 *  - total: number of dots
 *  - activeIndex: which dot is filled
 */
export default function PaginationDots({ total, activeIndex }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === activeIndex ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: Colors.dot.active,
    width: 20, // wider pill for active
    borderRadius: 4,
  },
  dotInactive: {
    backgroundColor: Colors.dot.inactive,
  },
});
