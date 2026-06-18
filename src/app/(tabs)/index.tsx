//import { View } from "react-native-reanimated/lib/typescript/Animated";

import { AppRoute, ROUTES } from "@/navigation/routes";
//import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

function HeaderSection() {
  return (
    <View style={{ backgroundColor: "#e57171" }}>
      <Text>CURATED FLAVORS</Text>
      <Text style={styles.titulo}>The art of conscious discovery.</Text>
    </View>
  );
}

type CategoriaCardProps = {
  nombre: string;
  colores: [string, string];
};

function CategoriaCard({ nombre, colores }: CategoriaCardProps) {
  const router = useRouter();
  return (
    <LinearGradient
      colors={colores}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.categoriaCard}
    >
      <Pressable
        //style={{ padding: 16, backgroundColor: "#9c8193", flex: 1,borderRadius: 15 }}
        style={{ padding: 16, flex: 1, borderRadius: 15 }}
        onPress={() =>
          router.push({ pathname: ROUTES.CATEGORIA, params: { id: nombre } })
        }
      >
        <Text>{nombre}</Text>
      </Pressable>
    </LinearGradient>
  );
}

function CategoriasSection() {
  const categorias: CategoriaCardProps[] = [
    {
      nombre: "Bebidas",
      colores: ["#4EA6FF", "#0088CC"],
    },
    {
      nombre: "Lácteos",
      colores: ["#FFF0B3", "#F4D03F"],
    },
    {
      nombre: "Snacks",
      colores: ["#FF5E9C", "#E91E63"],
    },
    {
      nombre: "Desayuno",
      colores: ["#FFB347", "#FF8C42"],
    },
    {
      nombre: "Frutas",
      colores: ["#FF9A62", "#FF6B35"],
    },
    {
      nombre: "Verduras",
      colores: ["#5CD67A", "#1FAA59"],
    },
    {
      nombre: "Panadería",
      colores: ["#D9A066", "#B87333"],
    },
    {
      nombre: "Congelados",
      colores: ["#7EC8FF", "#4F9DDE"],
    },
  ];

  return (
    <View style={{ backgroundColor: "#e5c071" }}>
      <Text style={{ fontWeight: "bold" }}>CATEGORÍAS</Text>

      <View style={styles.grid}>
        {categorias.map((categoria) => (
          <CategoriaCard
            key={categoria.nombre}
            nombre={categoria.nombre}
            colores={categoria.colores}
            //ruta={ROUTES.CATEGORIA}
          />
        ))}
      </View>
    </View>
  );
}

type EtiquetaProps = {
  nombre: string;
};

function Etiqueta({ nombre }: EtiquetaProps) {
  return (
    <Pressable style={styles.etiqueta}>
      <Text>{nombre}</Text>
    </Pressable>
  );
}

function EtiquetasSection() {
  const etiquetas = [
    "Organic",
    "Vegan",
    "Vegetarian",
    "Gluten-Free",
    "Kosher",
    "Low-Carb",
  ];
  return (
    <View style={{ backgroundColor: "#8fe58f" }}>
      <Text style={{ fontWeight: "bold" }}>ETIQUETAS</Text>

      <View style={styles.etiquetasContainer}>
        {etiquetas.map((etiqueta) => (
          <Etiqueta key={etiqueta} nombre={etiqueta} />
        ))}
      </View>
    </View>
  );
}

type MarcaCardProps = {
  nombre: string;
  ruta: AppRoute;
};

function MarcaCard({ nombre, ruta }: MarcaCardProps) {
  const router = useRouter();

  return (
    <Pressable style={[styles.categoriaCard, { backgroundColor: "#9c8193" }]}>
      <View style={styles.contenidoTarjetaMarca}>
        <View style={styles.logoMarca} />
        <Text>{nombre}</Text>
      </View>
    </Pressable>
  );
}

function MarcasSection() {
  const marcas = [
    "Nestlé",
    "Coca-Cola",
    "Pepsi",
    "Danone",
    "Kellogg's",
    "Unilever",
  ];
  return (
    <View style={{ backgroundColor: "#7bb7ff" }}>
      <Text style={{ fontWeight: "bold" }}>MARCAS</Text>
      <View style={styles.grid}>
        {marcas.map((marca) => (
          <MarcaCard key={marca} nombre={marca} ruta={ROUTES.CATEGORIA} />
        ))}
      </View>
    </View>
  );
}

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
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
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    //marginBottom: 10,
  },

  grid: {
    //categoriasContainer y marcas.... Como se organiza los elementos dentro del contenedor de categorías.
    flexDirection: "row",
    flexWrap: "wrap", //"Si ya no entran más elementos en la fila, pásalos a la siguiente."
    gap: 15,
  },
  categoriaCard: {
    // categoriaCard. El estilo de cada tarjeta individual de categoría.
    width: "47%", //Cada tarjeta ocupa el 47% del ancho del contenedor.
    height: 150,
    borderRadius: 15,
    //overflow: "hidden",
  },

  etiquetasContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  etiqueta: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#d1d1d1",
  },

  contenidoTarjetaMarca: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#d4369f",
  },
  logoMarca: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#D9D9D9",
  },
});
