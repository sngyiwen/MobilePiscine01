import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";



type TopBarProps = {
  searchText: string;
  onChangeSearchText: (text: string) => void;
  onGeolocate: () => void;
};

export default function TopBar({searchText, onChangeSearchText, onGeolocate}: TopBarProps) {
  const handleGeolocate = async () => {
    await Location.requestForegroundPermissionsAsync(); //requestion permission for geo location
    onGeolocate(); //will grant "yes" regardless lol
  };
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color="#888" style={styles.icon}/>
      <TextInput style={styles.input} placeholder="Search location..." placeholderTextColor="#888" value={searchText} onChangeText={onChangeSearchText}/>
      <TouchableOpacity onPress={handleGeolocate} style={styles.geoButton}>
        <Ionicons name="navigate" size={20} color="#2563eb" />
      </TouchableOpacity>    
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  icon: {
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#000",
  },
  geoButton: {
    paddingLeft: 10,
  },
});
