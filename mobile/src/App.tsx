import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import * as ServiceDiscovery from "@inthepocket/react-native-service-discovery";

export default function App() {
  useEffect(() => {
    const fl = ServiceDiscovery.addEventListener("serviceFound", (service) => {
      console.log("FOUND", service);
    });

    ServiceDiscovery.startSearch("devicen");

    return () => {
      ServiceDiscovery.stopSearch("devicen");
      fl.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
