import { ROUTES } from "@/navigation/routes";
import { useRouter } from "expo-router";
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

function HeaderSection() {
  return (
    <View style={{ backgroundColor: "#e57171" }}>
      <Text>Listado de producto de la cateogria seleccionada</Text>
      <View style={styles.contenedorBuscador}>
        <TextInput
          style={styles.buscador}
          placeholder="Search juices, craft sodas, teas..."
          placeholderTextColor="#9ca3af"
        />
      </View>
    </View>
  );
}

type ProductosCardProps = {
  nombre: string;
  marca: string;
};

function ProductosCard({ nombre, marca }: ProductosCardProps) {
  const router = useRouter();
  return (
    <View style={styles.productoCard}>
      <View style={styles.imageContainer}>{/* imagen */}</View>

      <View style={styles.infoContainer}>
        <View style={styles.topContainer}>
          <Text>{nombre}</Text>
          <Text>{marca}</Text>
        </View>

        <View style={styles.bottomContainer}>
          <Pressable
            style={styles.boton}
            onPress={() =>
              router.push({ pathname: ROUTES.DETALLE, params: { id: nombre } })
            }
          >
            <Text>Detalle</Text>
          </Pressable>
          <Pressable style={styles.boton} onPress={() => {}}>
            <Text>Boton</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function ProductosSection() {
  //const { id } = useLocalSearchParams();
  const productos = [
    {
      id: "Agua Mineral 500ml",
      marca: "EcoVida",
    },
    {
      id: "Jugo de Naranja Orgánico",
      marca: "PuroSol",
    },
    {
      id: "Kombucha de Arándanos",
      marca: "BioFlavors",
    },
  ];

  return (
    <View style={{ backgroundColor: "#e5c071" }}>
      {/* <Text> {id}</Text> */}
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductosCard nombre={item.id} marca={item.marca} />
        )}
      />
    </View>
  );
}

export default function CategoriaScreen() {
  return (
    <View style={styles.container}>
      <HeaderSection />

      <ProductosSection />
    </View>
  );
}

// ESTILOS DE LA PANTALLA
const styles = StyleSheet.create({
  container: {
    flex: 1,
    //justifyContent: "center",
    padding: 20,
    flexDirection: "column",
  },
  contenedorBuscador: {
    width: "100%",
  },
  buscador: {
    height: 46,
    backgroundColor: "#f3f4f6",
    borderRadius: 23,
    paddingHorizontal: 20,
    fontSize: 15,
    color: "#111827",
  },

  //estilos para el card de producto
  productoCard: {
    flexDirection: "row", // imagen | información
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    height: 140,
    marginBottom: 15,
  },

  imageContainer: {
    width: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff9999", // temporal
  },

  infoContainer: {
    flex: 1, //flex padre de topContainer y bottomContainer. Ocupa todo el espacio restante del card después de asignar el ancho fijo a la imagen.
    padding: 10,
    backgroundColor: "#99ff99", // temporal
  },

  topContainer: {
    flex: 0.6,
    backgroundColor: "#9999ff", // temporal
  },

  bottomContainer: {
    flexDirection: "row",
    flex: 0.4,
    gap: 10,
    backgroundColor: "#ffff99", // temporal
  },
  boton: {
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#e57171",
    justifyContent: "center",
    alignItems: "center",
  },
});
