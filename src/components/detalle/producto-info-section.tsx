import { Product } from "@/services/productos.service";
import { StyleSheet, Text, View } from "react-native";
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

type ProductoInfoSectionProps = {
  product: Product;
};

export function ProductoInfoSection({ product }: ProductoInfoSectionProps) {
  //const { id } = useLocalSearchParams();

  const n = product.nutriments;
  return (
    <View style={styles.productoInfoSection}>
      {/* Marca y nombre */}
      <View style={styles.headerInfoContainer}>
        {/* <Text>OATLY</Text> */}
        {product.brands ? (
          <Text style={styles.brand}>
            {product.brands.split(",")[0].toUpperCase()}
          </Text>
        ) : null}
        <Text style={{ fontSize: 30, fontWeight: "bold" }}>
          {product.product_name}
        </Text>
      </View>

      {/* Scores */}
      <View style={styles.scoresContainer}>
        <ScoreCard titulo="NUTRI-SCORE" valor={product.nutriscore_grade} />
        {/* <ScoreCard titulo="NOVA GROUP" valor="1" /> */}
        <ScoreCard titulo="ECO-SCORE" valor={product.ecoscore_grade} />
      </View>

      {/* Valores rápidos */}
      <View style={styles.valoresRapidosContainer}>
        <ValorRapidoCard
          titulo="ENERGY"
          valor={`${n?.["energy-kj_100g"] ?? "-"}g`}
        />
        <ValorRapidoCard titulo="FAT" valor={`${n?.fat_100g ?? "-"}g`} />
        <ValorRapidoCard
          titulo="PROTEIN"
          valor={`${n?.proteins_100g ?? "-"}g`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    //backgroundColor: "#e5c071",
  },
  //<productoInfoSection> -> <ScoreCard> y su contenedor
  scoresContainer: {
    flexDirection: "row",
    gap: 100,
    //backgroundColor: "#a87a15",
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
    //backgroundColor: "#a87a15",
  },
  valorRapidoCard: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
    padding: 12,
  },

  ////////////////////////////////
  brand: {
    fontSize: 11,
    fontWeight: "700",
    color: "#00640a",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
});
