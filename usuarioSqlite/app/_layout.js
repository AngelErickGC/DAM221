import { Stack } from "expo-router";
import { useEffect } from "react";
import { initDatabase } from "../src/database/database";

export default function RootLayout() {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="detalle" options={{ title: "Detalle del Usuario" }} />
      <Stack.Screen name="actualiza" options={{ title: "Actualizar Usuario" }} />
    </Stack>
  );
}