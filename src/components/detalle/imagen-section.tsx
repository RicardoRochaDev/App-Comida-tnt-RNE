import { Product } from "@/services/productos.service";
import { Image, StyleSheet, Text, View } from "react-native";

type ImagenSectionProps = {
  product: Product;
};

export function ImagenSection({ product }: ImagenSectionProps) {
  return (
    <View style={styles.imagenSection}>
      <View style={styles.imagenProductoContainer}>
        {/* Imagen del producto */}
        {product.image_front_url || product.image_url ? (
          <Image
            source={{ uri: product.image_front_url || product.image_url }}
            style={styles.heroImage}
            resizeMode="contain"
          />
        ) : (
          <Text>Sin imagen</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  //Estilos de <ImagenSection>
  imagenSection: {
    height: 350,
    backgroundColor: "#F98A7A",
    justifyContent: "center",
    alignItems: "center",
  },
  imagenProductoContainer: {
    width: 200,
    height: 280,
    //backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  /////////////////////////////////////
  heroImage: {
    width: "65%",
    height: "90%",
  },
});
