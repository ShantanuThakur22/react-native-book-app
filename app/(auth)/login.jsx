import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import { Spacer } from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";
import ThemedTextInput from "../../components/ThemedTextInput";
import { useState } from "react";
import { useUser } from "../hooks/useUser";
import { Colors } from "../../constants/Color";


export function Login() {

  const [email,setEmail]= useState("")
  const [password,setPassword]= useState("")
  const [error,setError] = useState(null)

  const {logging}= useUser()

  const handleOnPress = async () => {
    setError(null)
    try {
      await logging(email,password)

    } catch (error) {
      setError(error.message)
    }
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
      <Spacer />
      <ThemedText title={true} style={styles.title}>
        Login to your account{" "}
      </ThemedText>

      <ThemedTextInput
        placeholder="Email"
        style={{ width: "80%", marginBottom: 20 }}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <ThemedTextInput
        placeholder="Password"
        style={{ width: "80%", marginBottom: 20 }}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <ThemedButton onPress={handleOnPress}>
        <Text style={{ color: "#ffff" }}>Login</Text>
      </ThemedButton>
      <Spacer/>

      {error && <Text style={styles.error}>{error}</Text>}

      <Spacer height={100} />
      <Link href="/register">
        <ThemedText style={{ textAlign: "center" }}>
          Register Instead
        </ThemedText>
      </Link>

    </ThemedView>
    
    </TouchableWithoutFeedback>
  );
}

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
  },
  error: {
    color: Colors.warning,
    padding: 10,
    backgroundColor: '#f5c1c8',
    borderColor: Colors.warning,
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: 10,
  }
});
