import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useAllEtiquetas } from "@/hooks/useCategorias";
import { useRouter } from "expo-router";

type EtiquetaProps = {
  id: string;
  nombre: string;
};

function Etiqueta({ id, nombre }: EtiquetaProps) {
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
    <Pressable
      style={styles.etiqueta}
      onPress={() => manejarNavegacion("label", id)}
    >
      {/* Mostramos el nombre limpio en la interfaz */}
      <Text style={styles.textoEtiqueta}>{nombre}</Text>
    </Pressable>
  );
}

export function EtiquetasSection() {
  // Traemos las etiquetas (que ahora es un array de objetos gracias al transformador)
  const { data: etiquetas = [], isPending, error } = useAllEtiquetas();

  // Control de estados de carga y error
  if (isPending) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0088CC" />
        <Text style={styles.loadingText}>Loading etiquetas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load etiquetas.</Text>
      </View>
    );
  }

  const topEtiquetas = etiquetas.slice(0, 24);

  return (
    <View style={styles.seccionContenedor}>
      <Text style={styles.tituloSeccion}>ETIQUETAS</Text>

      <View style={styles.etiquetasContainer}>
        {topEtiquetas.map((etiqueta) => (
          <Etiqueta key={etiqueta.id} id={etiqueta.id} nombre={etiqueta.name} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  seccionContenedor: {
    backgroundColor: "#8fe58f",
    padding: 15,
  },
  tituloSeccion: {
    fontWeight: "bold",
    marginBottom: 10,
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
  textoEtiqueta: {
    color: "#333333",
    fontWeight: "600",
    fontSize: 14,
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
