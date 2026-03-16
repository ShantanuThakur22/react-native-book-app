import { View, TextInput, useColorScheme } from "react-native";
import { Colors } from "../constants/Color";

const ThemedTextInput = ({ style, ...props }) => {
  const colorSchmem = useColorScheme();
  const theme = Colors[colorSchmem] ?? Colors.light;
  return (
    <TextInput
      style={[
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 20,
          borderRadius: 6,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedTextInput;
