import { useAllCategorias } from "@/hooks/useCategorias";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

//const categoriasPromise = getCategoriesV3("bebidas");
const PALETA_DEGRADADOS: [string, string][] = [
  ["#4EA6FF", "#0088CC"], // Azul
  ["#FFF0B3", "#F4D03F"], // Amarillo
  ["#FF5E9C", "#E91E63"], // Rosa
  ["#FFB347", "#FF8C42"], // Naranja
  ["#5CD67A", "#1FAA59"], // Verde
  ["#D9A066", "#B87333"], // Marrón/Panadería
  ["#7EC8FF", "#4F9DDE"], // Celeste
  ["#D689FF", "#9B59B6"], // Violeta
];

type CategoriaCardProps = {
  nombre: string;
  tagId: string; // Ej: "en:snacks" o "en:beverages"
  colores: [string, string];
};

function CategoriaCard({ nombre, colores, tagId }: CategoriaCardProps) {
  const router = useRouter();

  const manejarNavegacion = (
    tipo: "category" | "brand" | "label",
    valor: string,
  ) => {
    router.push({
      pathname: "/categoria/[id]",
      params: { id: valor, tipo: tipo },
    });
  };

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
        onPress={() => manejarNavegacion("category", tagId)}
      >
        <Text>{nombre.toUpperCase()}</Text>
      </Pressable>
    </LinearGradient>
  );
}

export function CategoriasSection() {
  // Llamamos al hook una sola vez renombrando 'data' a 'categorias'
  const { data: categorias = [], isPending, error } = useAllCategorias();

  // Control de estados de carga y error
  if (isPending) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0088CC" />
        <Text style={styles.loadingText}>Loading categories...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load categories.</Text>
      </View>
    );
  }

  // console.log("=== CANTIDAD DE CATEGORÍAS EN UI ===", categorias.length);
  // if (categorias.length > 0) {
  //   console.log("Ejemplo de primera categoría:", categorias[0]);
  // }

  //console.log("categoríaSSSS:", categorias);

  // Tomamos las primeras 24 categorías de forma segura
  const topCategorias = categorias.slice(0, 24);
  //console.log("topCategorias", topCategorias]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]0.4
  //
  // );

  return (
    <View style={{ backgroundColor: "#e5c071" }}>
      <Text style={{ fontWeight: "bold" }}>CATEGORIES</Text>
      {/* <Button onPressIn={prueba}> click</Button> */}
      <View style={styles.grid}>
        {topCategorias.map((cat, index) => {
          // Asigna un degradado de la paleta usando el residuo del índice
          const coloresGradiente =
            PALETA_DEGRADADOS[index % PALETA_DEGRADADOS.length];
          return (
            <CategoriaCard
              key={cat.id}
              nombre={cat.name}
              tagId={cat.id}
              colores={coloresGradiente}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  ///NUEVOOOOOOOOOOOOO
  textoCategoria: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 14,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  centerContainer: {
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 8,
    color: "#666",
    fontSize: 13,
  },
  errorText: {
    color: "#cc0000",
    fontSize: 13,
    fontWeight: "600",
  },
});
