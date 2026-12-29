import React, { useState } from "react";
import BottomBar from "./components/BottomBar";
import TopBar from "./components/TopBar";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import TabContent from "./screens/TabContent";

const tabNames = ["Currently", "Today", "Weekly"];

export default function App() {
    const [index, setIndex] = useState(0);
    // const [searchText, setSearchText] = useState("");
    // const [subtitle, setSubtitle] = useState("");

    // const handleChangeSearchText = (text: string) => {
    //   setSearchText(text);
    //   setSubtitle(text);
    // };

    // const handleGeolocate = () => {
    //   setSearchText("");
    //   setSubtitle("Geolocation");
    // };

    return (
      <SafeAreaView style={styles.container}>
        {/* <TopBar
          searchText={searchText}
          onChangeSearchText={handleChangeSearchText}
          onGeoLocate={handleGeolocate}
        />
        <TabContent tabName={tabNames[index]} subtitle={subtitle} /> */}
        <BottomBar activeIndex={index} onSelect={setIndex} />
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
