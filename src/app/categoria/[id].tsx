import {
  useProductosByCategoria,
  useProductosByEtiqueta,
  useProductosByMarca,
} from "@/hooks/useProductos";
import { ROUTES } from "@/navigation/routes";
import { Product } from "@/services/productos.service";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

function HeaderSection() {
  return (
    <View style={{ backgroundColor: "#e57171" }}>
      <Text style={{ fontWeight: "bold", fontSize: 24 }}>
        Listado de productos
      </Text>
      {/* <View style={styles.contenedorBuscador}>
        <TextInput
          style={styles.buscador}
          placeholder="Search juices, craft sodas, teas..."
          placeholderTextColor="#9ca3af"
        />
      </View> */}
    </View>
  );
}

type ProductosCardProps = {
  nombre: string;
  marca: string;
  imagen: string;
  code: string;
  nutri_core: string;
  eco_core: string;
};

function ProductosCard({
  nombre,
  marca,
  imagen,
  code,
  nutri_core,
  eco_core,
}: ProductosCardProps) {
  const router = useRouter();
  return (
    <View style={styles.productoCard}>
      <Pressable
        style={styles.imageContainer}
        onPress={() =>
          router.push({ pathname: ROUTES.DETALLE, params: { id: code } })
        }
      >
        <Image
          source={{ uri: imagen }}
          style={styles.heroImage}
          resizeMode="contain"
        />
      </Pressable>

      <View style={styles.infoContainer}>
        <View style={styles.topContainer}>
          <Text style={{ fontWeight: "bold" }}>{nombre}</Text>
          <Text>{marca}</Text>
        </View>

        <View style={styles.bottomContainer}>
          <View style={{ flexDirection: "column", alignItems: "center" }}>
            <Text> NutriScore: </Text>
            <Text>{nutri_core}</Text>
          </View>
          <View style={{ flexDirection: "column", alignItems: "center" }}>
            <Text> EcoScore: </Text>
            <Text> {eco_core}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

type ProductosSectionProps = {
  productos: Product[];
};

function ProductosSection({ productos }: ProductosSectionProps) {
  //const { id } = useLocalSearchParams(); //Para el paso de variables entre pantallas
  // const productos = [
  //   {
  //     id: "Agua Mineral 500ml",
  //     marca: "EcoVida",
  //   },
  //   {
  //     id: "Jugo de Naranja Orgánico",
  //     marca: "PuroSol",
  //   },
  //   {
  //     id: "Kombucha de Arándanos",
  //     marca: "BioFlavors",
  //   },
  // ];

  return (
    <View>
      {/* <View style={{ backgroundColor: "#e5c071" }}></View> */}
      {/* <Text> {id}</Text> */}
      <FlatList
        data={productos}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <ProductosCard
            nombre={item.product_name}
            marca={item.brands}
            imagen={item.image_url}
            code={item.code}
            nutri_core={item.nutriscore_grade}
            eco_core={item.ecoscore_grade}
          />
        )}
      />
    </View>
  );
}

//Renombar a ProductosScreen en el futuro.
export default function CategoriaScreen() {
  const { id, tipo } = useLocalSearchParams<{ id: string; tipo: string }>();

  //console.log("'ID' DE LA CATEGORIA SELECCIONADA", id);

  const { data } = useProductosByCategoria(id);

  const { data: dataCategoria } = useProductosByCategoria(id, {
    enabled: tipo === "category",
  });
  const { data: dataLabel } = useProductosByEtiqueta(id, {
    enabled: tipo === "label",
  });
  const { data: dataMarca } = useProductosByMarca(id, {
    enabled: tipo === "brand",
  });

  // 2. Tu condicional limpio para elegir qué paquete de datos usar:
  let dataFinal = null;

  if (tipo === "brand") {
    dataFinal = dataMarca;
  } else if (tipo === "label") {
    dataFinal = dataLabel;
  } else {
    dataFinal = dataCategoria; // Si es 'category' o si viene undefined (lo viejo), entra acá
  }

  //console.log("DATAAAAAAAAAAAA", data);
  //console.log("DATA", JSON.stringify(data?.products[0]));

  //console.log("DATA COMPLETO", JSON.stringify(data, null, 2));
  //console.log("DATA INDIVUDUAL", JSON.stringify(data?.products[0], null, 2));

  const productos = data?.products ?? [];
  //console.log("DATA DE PRODUCTOS", JSON.stringify(productos, null, 2));

  return (
    <View style={styles.container}>
      <HeaderSection />

      <ProductosSection productos={productos} />
      {/* <Text>{JSON.stringify(data?.products[0])}</Text> */}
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
    //backgroundColor: "#99ff99", // temporal
  },

  topContainer: {
    flex: 0.6,
    //backgroundColor: "#9999ff", // temporal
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

  ////////////////////////////////
  heroImage: {
    width: "65%",
    height: "90%",
  },
});
