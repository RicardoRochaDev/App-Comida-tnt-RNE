//import { View } from "react-native-reanimated/lib/typescript/Animated";

import { CategoriasSection } from "@/components/home/categorias-section";
import { EtiquetasSection } from "@/components/home/etiquetas-section";
import { HeaderSection } from "@/components/home/header-section";
import { MarcasSection } from "@/components/home/marcas-section";
import { ScrollView, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <HeaderSection />

      <CategoriasSection />

      <EtiquetasSection />

      <MarcasSection />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, //Esto permite que el contenedor mida como mínimo el tamaño de la pantalla, pero que pueda estirarse libremente hacia abajo si hay más elementos.
    //justifyContent: "center",
    padding: 15,
    flexDirection: "column",
  },
});
