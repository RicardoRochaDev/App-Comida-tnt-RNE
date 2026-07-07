import { useAllMarcas } from "@/hooks/useCategorias";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type MarcaCardProps = {
  id: string;
  nombre: string;
};

function MarcaCard({ id, nombre }: MarcaCardProps) {
  const router = useRouter();

  const manejarNavegacion = () => {
    router.push({
      pathname: "/categoria/[id]",
      params: { id: id, tipo: "brand" },
    });
  };

  return (
    <Pressable
      style={[styles.categoriaCard, { backgroundColor: "#9c8193" }]}
      onPress={manejarNavegacion}
    >
      <View style={styles.contenidoTarjetaMarca}>
        <View style={styles.logoMarca} />
        <Text style={styles.textoMarca}>{nombre}</Text>
      </View>
    </Pressable>
  );
}

export function MarcasSection() {
  const { data: marcas = [], isPending, error } = useAllMarcas();

  // Control de estados de carga y error para que la UI no se rompa
  if (isPending) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0088CC" />
        <Text style={styles.loadingText}>Loading marcas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load marcas.</Text>
      </View>
    );
  }

  return (
    <View style={styles.seccionContenedor}>
      <Text style={styles.tituloSeccion}>MARCAS</Text>
      <View style={styles.grid}>
        {marcas.map((marca) => (
          <MarcaCard key={marca.id} id={marca.id} nombre={marca.name} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  seccionContenedor: {
    backgroundColor: "#7bb7ff",
    padding: 15,
  },
  tituloSeccion: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
  },
  categoriaCard: {
    width: "47%",
    height: 150,
    borderRadius: 15,
    overflow: "hidden",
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
    marginBottom: 8,
  },
  textoMarca: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
    textAlign: "center",
  },
  // Estilos para los estados de carga y error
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
