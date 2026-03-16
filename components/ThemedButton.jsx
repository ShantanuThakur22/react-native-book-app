import { View, Text,StyleSheet } from "react-native";
import { Colors } from "../constants/Color";
import { Pressable } from "react-native";

const ThemedButton = ({style,children,...props}) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.btn,
        pressed && styles.pressed,
        style
      ]}
      {...props}
    >
      {children}
    </Pressable>
  );
};

export default ThemedButton;

const styles= StyleSheet.create({
  btn:{
    backgroundColor:Colors.primary,
    padding:15,
    borderRadius:5,
    marginVertical:10
  },
  pressed:{
    opacity:0.8
  }
})
