import {Stack } from "expo-router";
import {useColorScheme } from "react-native";
import { Colors } from "../constants/Color";
import {StatusBar} from 'expo-status-bar'
import { UserProvider } from "./context/UserContext";
import { BooksProvider } from "./context/BooksContext";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  console.log(colorScheme);

  const theme = Colors[colorScheme] ?? Colors.light;
  return (
    <UserProvider>
      <BooksProvider>
      <StatusBar value='auto'/>
      <Stack
        screenOptions={{
          //These are the default behaviour but we can change it as seprately give options to each screen below
          headerStyle: { backgroundColor: theme.navBackground },
          headerTintColor: theme.title,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false}} />
        <Stack.Screen name="(dashboard)" options={{ headerShown: false}} />
        
      </Stack>
      </BooksProvider>
    </UserProvider>
  );
};

export default RootLayout;
