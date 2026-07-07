
import { searchProductsByBrand, searchProductsByCategory, searchProductsByLabel, searchProductsByText } from "@/services/productos.service";
import { useQuery } from "@tanstack/react-query";



//Busca productos por categoria. Ej: "en:beverages"
export function useProductosByCategoria(categoria: string, options?: { enabled?: boolean }){  
  const response = useQuery({
    queryKey: ["products", categoria],
    staleTime: 2_000, 
    queryFn: async () =>{
      // la función searchProducts es la que hace la llamada a la API para buscar productos por categoria
      return await searchProductsByCategory(categoria); 
    },
  });

  return response;
}

export function useProductosByEtiqueta(etiqueta: string, options?: { enabled?: boolean }){  
  const response = useQuery({
    queryKey: ["products", etiqueta],
    staleTime: 2_000, 
    queryFn: async () =>{
      // la función searchProducts es la que hace la llamada a la API para buscar productos por categoria
      return await searchProductsByLabel(etiqueta); 
    },
  });

  return response;
}

export function useProductosByMarca(marca: string, options?: { enabled?: boolean }){  
  const response = useQuery({
    queryKey: ["products", marca],
    staleTime: 2_000, 
    queryFn: async () =>{
      // la función searchProducts es la que hace la llamada a la API para buscar productos por categoria
      return await searchProductsByBrand(marca); 
    },
  });

  return response;
}



// export function useCategoria(id: string){  
//   const response = useQuery({
//     queryKey: ["categorias", id],
//     staleTime: 5_000, 
//     queryFn: function () {
//       return getCategoriesV3("Bebidas"); //para la IA: esto hay que cambiarlo
//     },
//   });

//   return response;
// }



// Hook para la búsqueda general por texto libre
export function useBuscarProductos(termino: string) {
  return useQuery({
    queryKey: ["products-search", termino],
    staleTime: 4_000, 
    queryFn: async () => {
      return await searchProductsByText(termino);
    },
    // No ejecuta la petición si el buscador está vacío
    enabled: termino.trim().length > 0,
  });
}
