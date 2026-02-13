import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={["#f2994a", "#141e30"]}
        style={styles.container}
      >
        <View style={styles.content}>


          <Image
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVigoLP45bLdeHhcqktAIAoEX7jNdaCc0Bp9z4jNAwv2f-12xST1T7f6VTm_NBZ2Lo7CSQT5RJqJnwJ6HCfjLG9b0odKmKxL0gtfT0iAc-Qj6r3iqSz3Y1GzC1RZD28Fw&s=10&ec=121528429" }}
            style={styles.profileImage}
          />


          <Text style={styles.name}>Tatiana Reine</Text>


          <Text style={styles.subtitle}>
            Mindfulness and wellbeing
          </Text>


          {["Last Album", "Blog", "Website", "Spotify"].map((item) => (
            <TouchableOpacity key={item} style={styles.button}>
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}


          <View style={styles.iconRow}>
            <Text style={styles.icon}>📘</Text>
            <Text style={styles.icon}>📸</Text>
            <Text style={styles.icon}>🎵</Text>
          </View>

        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60
  },

  content: {
    alignItems: "center",
    paddingHorizontal: 30
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15
  },

  name: {
    color: "white",
    fontSize: 20,
    fontWeight: "600"
  },

  subtitle: {
    color: "#ddd",
    marginBottom: 30
  },

  button: {
    width: "100%",
    backgroundColor: "#eee",
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 15,
    alignItems: "center"
  },

  buttonText: {
    fontWeight: "500"
  },

  iconRow: {
    flexDirection: "row",
    marginTop: 20
  },

  icon: {
    fontSize: 22,
    marginHorizontal: 15,
    color: "white"
  }
});
