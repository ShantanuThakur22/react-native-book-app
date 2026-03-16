import { View, Text, StyleSheet } from "react-native";
import { useUser } from "../hooks/useUser";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import { Spacer } from "../../components/Spacer";
import ThemedButton from "../../components/ThemedButton";


const Profile = () => {
  const {logout,user} =useUser()
  return (
    <ThemedView style={styles.container}>
      {user ?  <ThemedText title={true} style={styles.heading}> {user.email} </ThemedText> : console.log("haven't loaded yet")}
      <Spacer/>

      <ThemedText style={styles.heading}>Time to start reading some books..</ThemedText>
      <Spacer/>
      <ThemedButton onPress={logout}>
        <Text style={{color:'#f2f2f2'}}>logout</Text>
      </ThemedButton>
    </ThemedView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
  },
  heading:{
    fontWeight:'bold',
    fontSize:18,
    textAlign:'center'
  }
});
