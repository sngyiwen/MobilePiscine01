import React, { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { StyleSheet } from "react-native";
import TopBar from "./components/TopBar";
import TabContent from "./screens/TabContent";
import BottomBar from "./components/BottomBar"

const tabNames = ["Currently", "Today", "Weekly"];

export default function App() {
  const [index, setIndex] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [subtitle, setSubtitle] = useState("");


  const handleGeolocate = () => {
    setSearchText("");
    setSubtitle("Geolocation")
  }

  const handleChangeSearchText = (text: string) => {
    setSearchText(text);
    setSubtitle(text);
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <TopBar
          searchText={searchText}
          onChangeSearchText={handleChangeSearchText} 
          onGeolocate={handleGeolocate}
        />
        <TabContent tabName={tabNames[index]} subtitle={subtitle} />
        <BottomBar activeIndex={index} onSelect={setIndex}/>
      </SafeAreaView>
    </SafeAreaProvider>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});