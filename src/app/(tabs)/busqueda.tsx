//import { useProductos } from "@/hooks/useProductos";
import { useBuscarProductos } from "@/hooks/useProductos";
import { ROUTES } from "@/navigation/routes";
import { Ionicons } from "@expo/vector-icons";
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { router, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { getProduct, Product } from "@/services/productos.service";

type HeaderSectionProps = {
  handleOpenModal: () => void;
  searchText: string;
  setSearchText: (text: string) => void;
};

function HeaderSection({
  handleOpenModal,
  searchText,
  setSearchText,
}: HeaderSectionProps) {
  return (
    <View style={styles.headerSection}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Buscar productos</Text>

      <View style={styles.contenedorBuscador}>
        {/* <View style={{ flex: 0.7 }}> */}
        {/* <Ionicons
            name="search"
            size={20}
            color="#a1a1aa"
            // style={styles.searchIcon}
          /> */}
        <TextInput
          style={styles.buscador}
          value={searchText}
          onChangeText={setSearchText} // Controla el texto en tiempo real
          placeholder="Search por labels, brands o categories"
          placeholderTextColor="#9ca3af"
        />
        {/* </View> */}
        {/* <View style={{ flex: 0.3 }}> */}
        <Pressable
          style={({ pressed }) => [
            styles.scanButton,
            pressed && styles.scanButtonPressed,
          ]}
          onPress={handleOpenModal}
        >
          <Ionicons name="barcode-outline" size={26} color="white" />
        </Pressable>
        {/* </View> */}
      </View>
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
  //const { id } = useLocalSearchParams();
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
  //   {
  //     id: "Agua Mineral 500mlDDD",
  //     marca: "EcoVida",
  //   },
  //   {
  //     id: "Jugo de Naranja OrgánicoDDD",
  //     marca: "PuroSol",
  //   },
  //   {
  //     id: "Kombucha de ArándanosDDD",
  //     marca: "BioFlavors",
  //   },
  // ];

  return (
    <View style={{ flex: 1 }}>
      {/* <View style={{ backgroundColor: "#e5c071", flex: 1 }}> */}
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

export default function BusquedaScreen() {
  //const { data } = useProductos("snack");

  // Estados para el buscador de texto y Debounce
  const [searchText, setSearchText] = useState<string>("");
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>("");

  // Mecanismo Debounce: evita llamadas continuas mientras se escribe
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchText]);

  // Consumo del Hook de búsqueda por texto libre
  const { data, isPending, isError } = useBuscarProductos(debouncedSearchText);
  const productosEncontrados = data?.products ?? [];

  const [modalVisible, setModalVisible] = useState<boolean>(false);

  useEffect(() => {
    if (productosEncontrados.length > 0) {
      const resultadoLimpio = productosEncontrados.map((prod) => ({
        code: prod.code,
        nombre: prod.product_name,
        marca: prod.brands || "Sin Marca",
        label: prod.labels || "Sin Etiquetas",
        categoria: prod.categories || "Sin Categoría",
      }));

      // El "null, 2" hace que se salte de línea y se apliquen 2 espacios de sangría
      console.log(
        "Resultados de la búsqueda:\n",
        JSON.stringify(resultadoLimpio, null, 2),
      );
    }
  }, [data]);

  // Barcode scan state
  const [scanState, setScanState] = useState<
    "idle" | "loading" | "found" | "not_found"
  >("idle");

  // Aqui voy a ir guardado el id del producto escaneado.
  const [scannedProductId, setScannedProductId] = useState<string | null>(null);

  const [permission, requestPermission] = useCameraPermissions();

  //Funcion que se ejecuta al presionar el boton de escanear. ////Abre el modal y reinicia el estado del escaneo.
  const handleOpenModal = () => {
    //setScanState("idle");
    setScannedProductId(null);
    setModalVisible(true);
  };

  //Funcion que se ejecuta al presionar el boton de cerrar modal. ////Cierra el modal.
  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleRetry = () => {
    setScanState("idle");
    setScannedProductId(null);
  };

  const handleBarcodeScan = async (result: BarcodeScanningResult) => {
    console.log("Barcode scanned:", result);
    setScanState("loading");

    setScannedProductId(result.data);
    try {
      await getProduct(result.data);
      setScanState("found");
    } catch {
      setScanState("not_found");
    }
  };

  const handleGoToProduct = () => {
    if (!scannedProductId) {
      return;
    }
    handleCloseModal();
    router.push({
      pathname: ROUTES.DETALLE,
      params: { id: scannedProductId },
    });
  };

  return (
    <View style={styles.container}>
      <HeaderSection
        handleOpenModal={handleOpenModal}
        searchText={searchText}
        setSearchText={setSearchText}
      />

      {/* Manejo dinámico de lo que ve el usuario en la lista */}
      {isPending && debouncedSearchText.trim().length > 0 ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#e57171" />
          <Text style={{ marginTop: 10, color: "#6b7280" }}>Buscando...</Text>
        </View>
      ) : isError ? (
        <View style={styles.centerContainer}>
          <Ionicons name="cloud-offline-outline" size={40} color="#ef4444" />
          <Text style={{ marginTop: 10, color: "#ef4444" }}>
            Error al conectar con el servidor
          </Text>
        </View>
      ) : debouncedSearchText.trim().length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="search-outline" size={48} color="#d1d5db" />
          <Text
            style={{ marginTop: 10, color: "#9ca3af", textAlign: "center" }}
          >
            Escribí una marca, categoría o etiqueta para empezar
          </Text>
        </View>
      ) : productosEncontrados.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#9ca3af" />
          <Text style={{ marginTop: 10, color: "#6b7280" }}>
            No hay resultados para "{debouncedSearchText}"
          </Text>
        </View>
      ) : (
        <ProductosSection productos={productosEncontrados} />
      )}

      <Modal
        visible={modalVisible} //Controlo el comportamiento del modal con el estado modalVisible
        animationType="slide"
        onRequestClose={handleCloseModal} // Para cerrar el modal con el boton de atras del telefono
        transparent
        statusBarTranslucent
      >
        <View style={styles.modalContainer}>
          {/* Modal header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Escanear código de barras</Text>
            <Pressable onPress={handleCloseModal} style={styles.closeButton}>
              <Ionicons name="close" size={28} color="#191c1d" />
            </Pressable>
          </View>

          {/* Camera area */}
          {/* Chequeo el estado del permiso de la camara y muestro la cámara o un mensaje de error según corresponda. */}
          {!permission ? (
            <View style={styles.permissionContainer}>
              <ActivityIndicator size="large" color="#00640a" />
            </View>
          ) : !permission.granted && permission.canAskAgain ? (
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={64} color="#d4d4d8" />
              <Text style={styles.permissionText}>
                Necesitamos permiso para usar la cámara
              </Text>
              <Pressable
                style={styles.permissionButton}
                onPress={requestPermission}
              >
                <Text style={styles.permissionButtonText}>
                  Solicitar permiso
                </Text>
              </Pressable>
            </View>
          ) : !permission.granted && !permission.canAskAgain ? (
            <View style={styles.permissionContainer}>
              <Ionicons name="settings-outline" size={64} color="#d4d4d8" />
              <Text style={styles.permissionText}>
                El permiso de cámara fue denegado.{"\n"}Habilitalo desde
                Ajustes.
              </Text>
              <Pressable
                style={styles.permissionButton}
                onPress={Linking.openSettings}
              >
                <Text style={styles.permissionButtonText}>Ir a Ajustes</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.cameraWrapper}>
              <CameraView
                style={styles.camera}
                facing="back"
                onBarcodeScanned={
                  scanState === "idle" ? handleBarcodeScan : undefined
                }
                barcodeScannerSettings={{
                  barcodeTypes: [
                    "aztec",
                    "ean13",
                    "ean8",
                    "qr",
                    "pdf417",
                    "upc_e",
                    "datamatrix",
                    "code39",
                    "code93",
                    "itf14",
                    "codabar",
                    "code128",
                    "upc_a",
                  ],
                }}
              />
            </View>
          )}

          {/* Funcion de barras escaneado: {scannedProductId} */}
          {(scanState === "found" || scanState === "not_found") && (
            <View
              style={[
                styles.resultCard,
                scanState === "not_found" && styles.resultCardError,
              ]}
            >
              {scanState === "found" ? (
                <>
                  <Ionicons name="checkmark-circle" size={36} color="#16a34a" />
                  <Text style={styles.resultTitle}>Producto encontrado</Text>
                  <Text style={styles.resultName} numberOfLines={2}>
                    {scannedProductId}
                  </Text>
                  <View style={styles.resultActions}>
                    <Pressable
                      style={styles.verProductoButton}
                      onPress={handleGoToProduct}
                    >
                      <Text style={styles.verProductoButtonText}>
                        Ver producto
                      </Text>
                      <Ionicons
                        name="arrow-forward"
                        size={18}
                        color="#ffffff"
                      />
                    </Pressable>
                    <Pressable style={styles.retryButton} onPress={handleRetry}>
                      <Text style={styles.retryButtonText}>
                        Volver a escanear
                      </Text>
                    </Pressable>
                  </View>
                </>
              ) : (
                <>
                  <Ionicons name="warning-outline" size={36} color="#ef4444" />
                  <Text style={[styles.resultTitle, { color: "#ef4444" }]}>
                    Producto no encontrado
                  </Text>
                  <Text style={styles.resultName} numberOfLines={2}>
                    {scannedProductId}
                  </Text>
                  <Text style={styles.resultSubtitle}>
                    Este producto no está en la base de datos
                  </Text>
                  <Pressable style={styles.retryButton} onPress={handleRetry}>
                    <Text style={styles.retryButtonText}>
                      Volver a escanear
                    </Text>
                  </Pressable>
                </>
              )}
            </View>
          )}
        </View>
      </Modal>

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
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  //estilos para el header section
  headerSection: {
    backgroundColor: "#e57171",
  },
  contenedorBuscador: {
    flexDirection: "row",
    //flex: 1,
    alignItems: "center",
    //backgroundColor: "#4f19e2",
    gap: 10,
  },
  buscador: {
    height: 46,
    backgroundColor: "#f3f4f6",
    borderRadius: 23,
    paddingHorizontal: 20,
    fontSize: 15,
    color: "#111827",
    flex: 1,
  },
  scanButton: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#00640a",
    justifyContent: "center",
    alignItems: "center",
  },
  scanButtonPressed: {
    opacity: 0.8,
  },
  // searchIcon: {
  //   position: "absolute",
  //   left: 16,
  //   zIndex: 1,
  // },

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
    //backgroundColor: "#ffff99", // temporal
  },
  boton: {
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#e57171",
    justifyContent: "center",
    alignItems: "center",
  },

  //Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: "#f8f9fa",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#191c1d",
  },
  closeButton: {
    padding: 4,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 40,
  },
  permissionText: {
    fontSize: 16,
    color: "#71717a",
    textAlign: "center",
    lineHeight: 24,
  },
  permissionButton: {
    marginTop: 8,
    backgroundColor: "#00640a",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  cameraWrapper: {
    flex: 1,
    position: "relative",
  },
  camera: {
    flex: 1,
  },
  resultCard: {
    margin: 20,
    padding: 24,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  resultCardError: {
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#191c1d",
    marginTop: 4,
  },
  resultName: {
    fontSize: 14,
    color: "#71717a",
    textAlign: "center",
    lineHeight: 20,
  },
  resultSubtitle: {
    fontSize: 14,
    color: "#71717a",
    textAlign: "center",
  },
  resultActions: {
    width: "100%",
    gap: 8,
    marginTop: 8,
  },
  verProductoButton: {
    backgroundColor: "#00640a",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  verProductoButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  retryButton: {
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  retryButtonText: {
    color: "#00640a",
    fontWeight: "600",
    fontSize: 14,
  },

  ////////////////////////////////
  heroImage: {
    width: "65%",
    height: "90%",
  },
});
