import { Text } from "react-native";
import { useEffect } from "react";
import { useUser } from "../../app/hooks/useUser";
import { useRouter } from "expo-router";
import ThemeLoader from "../ThemeLoader";

const UserOnly = ({ children }) => {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (authChecked && !user) {
      router.replace("/login");
    }
  }, [user, authChecked]);

  // 1️⃣ Still checking auth
  if (!authChecked) {
    return <ThemeLoader/>;
  }

  // 2️⃣ Auth checked but not logged in
  if (!user) {
    return null;
  }

  // 3️⃣ Logged in
  return children;
};

export default UserOnly;