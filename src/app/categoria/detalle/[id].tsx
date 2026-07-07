import { ImagenSection } from "@/components/detalle/imagen-section";
import { IngredientesSection } from "@/components/detalle/ingredientes-section";
import { NutricionSection } from "@/components/detalle/nutricion-section";
import { ProductoInfoSection } from "@/components/detalle/producto-info-section";
import { useProducto } from "@/hooks/useProducto";
import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function DetalleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: product, isLoading, isError } = useProducto(String(id));

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00640a" />
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No se pudo cargar el producto.</Text>
      </View>
    );
  }

  const n = product.nutriments;

  //console.log("DETALLE DEL PRODUCTO", product);
  console.log("DETALLE DEL PRODUCTO", JSON.stringify(product, null, 2));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ImagenSection product={product} />

      <View style={styles.SubContainer}>
        <ProductoInfoSection product={product} />
        <IngredientesSection product={product} />
        <NutricionSection product={product} />
      </View>
    </ScrollView>
  );
}

// ESTILOS DE LA PANTALLA
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    //justifyContent: "center",
    //padding: 20,
    flexDirection: "column",
  },
  SubContainer: {
    backgroundColor: "#e5c071",
    padding: 20,
    gap: 20,
  },

  ///////////////////////////////
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  errorText: {
    fontSize: 16,
    color: "#c62828",
  },
});
