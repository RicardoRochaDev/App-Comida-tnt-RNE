import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function ImagenSection() {
  return (
    <View style={styles.imagenSection}>
      <View style={styles.imagenProductoContainer}>
        {/* Imagen del producto */}
      </View>
    </View>
  );
}

type ScoreCardProps = {
  titulo: string;
  valor: string;
};

function ScoreCard({ titulo, valor }: ScoreCardProps) {
  return (
    <View style={styles.scoreCard}>
      <Text>{titulo}</Text>
      <Text>{valor}</Text>
    </View>
  );
}
type ValorRapidoCardProps = {
  titulo: string;
  valor: string;
};

function ValorRapidoCard({ titulo, valor }: ValorRapidoCardProps) {
  return (
    <View style={styles.valorRapidoCard}>
      <Text>{titulo}</Text>
      <Text>{valor}</Text>
    </View>
  );
}

function ProductoInfoSection() {
  const { id } = useLocalSearchParams();
  return (
    <View style={styles.productoInfoSection}>
      {/* Marca y nombre */}
      <View style={styles.headerInfoContainer}>
        <Text>OATLY</Text>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>{id}</Text>
      </View>

      {/* Scores */}
      <View style={styles.scoresContainer}>
        <ScoreCard titulo="NUTRI-SCORE" valor="A" />
        <ScoreCard titulo="NOVA GROUP" valor="1" />
        <ScoreCard titulo="ECO-SCORE" valor="A" />
      </View>

      {/* Valores rápidos */}
      <View style={styles.valoresRapidosContainer}>
        <ValorRapidoCard titulo="ENERGY" valor="193 kJ" />
        <ValorRapidoCard titulo="FAT" valor="1.5g" />
        <ValorRapidoCard titulo="PROTEIN" valor="1.0g" />
      </View>
    </View>
  );
}

function IngredientesSection() {
  return (
    <View style={styles.ingredientesSection}>
      <View style={styles.ingredientsContainer}>
        <Text style={styles.sectionTitle}>INGREDIENTS</Text>
        <Text>
          Water, oats (10%), rapeseed oil, calcium carbonate, calcium
          phosphates, iodized salt, vitamins.
        </Text>
      </View>

      <View style={styles.allergensContainer}>
        <Text style={styles.sectionTitle}>ALLERGENS</Text>
        <Text>Contains oats.</Text>
      </View>
    </View>
  );
}

type NutricionRowProps = {
  nombre: string;
  valor: string;
};

function NutricionRow({ nombre, valor }: NutricionRowProps) {
  return (
    <View style={styles.nutricionRow}>
      <Text>{nombre}</Text>

      <Text>{valor}</Text>
    </View>
  );
}

function NutricionSection() {
  const nutricionFacts = [
    { nombre: "Energy", valor: "193 kJ" },
    { nombre: "Fat", valor: "1.5 g" },
    { nombre: "Carbohydrate", valor: "6.7 g" },
    { nombre: "Protein", valor: "1.0 g" },
    { nombre: "Salt", valor: "0.1 g" },
  ];

  return (
    <View style={styles.nutricionSection}>
      <Text style={styles.sectionTitle}>NUTRITION FACTS</Text>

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

export default function DetalleScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ImagenSection />

      <View style={styles.SubContainer}>
        <ProductoInfoSection />
        <IngredientesSection />
        <NutricionSection />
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
    backgroundColor: "#FFFFFF",
  },

  //Estilos de <ProductoInfoSection>
  productoInfoSection: {
    backgroundColor: "#ffffff",
    borderRadius: 50,
    padding: 30,
    flexDirection: "column",
    gap: 20,
    marginTop: -50,
  },

  headerInfoContainer: {
    //paddingBottom: 20,
    backgroundColor: "#e5c071",
  },
  //<productoInfoSection> -> <ScoreCard> y su contenedor
  scoresContainer: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "#a87a15",
  },
  scoreCard: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
  },
  //<productoInfoSection> -> <valorRapidoCard> y su contenedor
  valoresRapidosContainer: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "#a87a15",
  },
  valorRapidoCard: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
    padding: 12,
  },

  //Estilos de <IngredientesSection>
  ingredientesSection: {
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 30,
    flexDirection: "column",
    gap: 20,
  },

  ingredientsContainer: {
    backgroundColor: "#8fe58f", // temporal
  },

  allergensContainer: {
    backgroundColor: "#7bb7ff", // temporal
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    paddingBottom: 10,
  },

  //Estilos de <NutricionSection>
  nutricionSection: {
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 30,
  },

  nutricionListContainer: {
    paddingTop: 20,
    backgroundColor: "#8fe58f", // temporal
  },

  nutricionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
});
