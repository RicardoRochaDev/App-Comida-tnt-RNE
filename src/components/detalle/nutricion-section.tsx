import { Product } from "@/services/productos.service";
import { StyleSheet, Text, View } from "react-native";
type NutricionRowProps = {
  nombre: string;
  valor: string | number;
};

function NutricionRow({ nombre, valor }: NutricionRowProps) {
  return (
    <View style={styles.nutricionRow}>
      <Text>{nombre}</Text>

      <Text>{valor}</Text>
    </View>
  );
}

type NutricionSectionProps = {
  product: Product;
};

export function NutricionSection({ product }: NutricionSectionProps) {
  const n = product.nutriments;

  const nutricionFacts = [
    { nombre: "Energy", valor: `${n["energy-kcal_100g"] ?? "-"} kcal` },
    { nombre: "Fat", valor: `${n?.fat_100g ?? "-"}g` },
    { nombre: "Carbohydrate", valor: `${n?.carbohydrates_100g ?? "-"}g` },
    { nombre: "Fibre", valor: `${n?.fiber_100g ?? "-"}g` },
    { nombre: "Protein", valor: `${n?.proteins_100g ?? "-"}g` },
    { nombre: "Salt", valor: `${n?.salt_100g ?? "-"}g` },
  ];

  return (
    <View style={styles.nutricionSection}>
      <Text style={styles.sectionTitle}>NUTRITION VALUES</Text>

      <View style={styles.nutricionListContainer}>
        {nutricionFacts.map((fact) => (
          <NutricionRow
            key={fact.nombre}
            nombre={fact.nombre}
            valor={fact.valor}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  //Estilos de <NutricionSection>
  nutricionSection: {
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 30,
  },

  nutricionListContainer: {
    paddingTop: 20,
    //backgroundColor: "#8fe58f", // temporal
  },

  nutricionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    paddingBottom: 10,
  },
});
