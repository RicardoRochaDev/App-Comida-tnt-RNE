// function CategoriasSection() {
//   const categorias = [
//     "Bebidas",
//     "Lácteos",
//     "Snacks",
//     "Desayuno",
//     "Postres",
//     "Chocolate",
//   ];

//   return (
//     <View style={{ backgroundColor: "#e5c071" }}>
//       <Text>CATEGORÍAS</Text>
//       {categorias.map((categoria) => (
//         <View key={categoria}>
//           <Text>{categoria}</Text>
//         </View>
//       ))}
//     </View>
//   );
// }

type CategoriaCardProps = {
  nombre: string;
  color: string;
  ruta: typeof ROUTES.CATEGORIA;
};

function CategoriaCard({ nombre, color, ruta }: CategoriaCardProps) {
  const router = useRouter();
  return (
    <Pressable
      style={[styles.categoriaCard, { backgroundColor: color }]}
      onPress={() =>
        router.push({ pathname: ROUTES.CATEGORIA, params: { id: nombre } })
      }
      //onPress={() => router.push(ruta)}
    >
      <View>
        <Text>{nombre}</Text>
      </View>
    </Pressable>
  );
}

function CategoriaCard({ nombre, color, ruta }: CategoriaCardProps) {
  const router = useRouter();
  return (
    <LinearGradient
      colors={["rgba(129, 69, 69, 0.5)", "rgba(0,0,0,0)"]}
      style={styles.categoriaCard}
    >
      <Pressable
        style={{ backgroundColor: "#9c8193", flex: 1 }}
        onPress={() =>
          router.push({ pathname: ROUTES.CATEGORIA, params: { id: nombre } })
        }
      >
        <View>
          <Text>{nombre}</Text>
        </View>
      </Pressable>
    </LinearGradient>
  );
}
