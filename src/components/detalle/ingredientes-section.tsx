import { Product } from "@/services/productos.service";
import { StyleSheet, Text, View } from "react-native";

type IngredientesSectionProps = {
  product: Product;
};

export function IngredientesSection({ product }: IngredientesSectionProps) {
  return (
    <View style={styles.ingredientesSection}>
      <View style={styles.ingredientsContainer}>
        <Text style={styles.sectionTitle}>INGREDIENTS</Text>
        <Text>{product.ingredients_text}</Text>
      </View>

      {/* <View style={styles.allergensContainer}>
        <Text style={styles.sectionTitle}>ALLERGENS</Text>
        <Text>Contains oats.</Text>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  //Estilos de <IngredientesSection>
  ingredientesSection: {
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 30,
    flexDirection: "column",
    gap: 20,
  },

  ingredientsContainer: {
    //backgroundColor: "#8fe58f", // temporal
  },

  allergensContainer: {
    backgroundColor: "#7bb7ff", // temporal
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    paddingBottom: 10,
  },
});
