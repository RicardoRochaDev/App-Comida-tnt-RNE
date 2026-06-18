import { Tabs } from "expo-router";
import React from "react";
export default function RootLayout() {
  //return <Slot />;
  //return <Stack />;
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ headerShown: false, title: "Inicio" }}
      />
      <Tabs.Screen
        name="favorito"
        options={{ headerShown: false, title: "Favoritos" }}
      />
      <Tabs.Screen
        name="busqueda"
        options={{ headerShown: false, title: "Busqueda" }}
      />
    </Tabs>
  );
}
