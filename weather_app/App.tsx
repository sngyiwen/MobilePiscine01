import React, { useState, useRef } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { StyleSheet } from "react-native";
import TopBar from "./components/TopBar";
import TabContent from "./screens/TabContent";
import BottomBar from "./components/BottomBar";
import PagerView from "react-native-pager-view";

const tabNames = ["Currently", "Today", "Weekly"];

export default function App() {
  const [index, setIndex] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const pagerRef = useRef<PagerView>(null);


  const handleGeolocate = () => {
    setSearchText("");
    setSubtitle("Geolocation")
  }

  const handleChangeSearchText = (text: string) => {
    setSearchText(text);
    setSubtitle(text);
  }
  const handleChangeSearchTab = (i: number) => {
    pagerRef.current?.setPage(i);
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <TopBar
          searchText={searchText}
          onChangeSearchText={handleChangeSearchText} 
          onGeolocate={handleGeolocate}
        />
        <PagerView 
          ref={pagerRef}
          style={styles.pager}
          initialPage={0}
          onPageSelected={(e) => setIndex(e.nativeEvent.position)}  
        >
          {tabNames.map((name) => (
            <TabContent key={name} tabName={name} subtitle={subtitle} />
          ))} 
        </PagerView>
        <BottomBar activeIndex={index} onSelect={handleChangeSearchTab}/>
      </SafeAreaView>
    </SafeAreaProvider>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
    pager: {
    flex: 1,
  },
});

