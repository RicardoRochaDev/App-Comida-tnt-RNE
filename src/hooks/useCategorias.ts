import { getCategoriesV3 } from "@/services/categorias";
import { CleanBrand, transformTaxonomyBrands } from "@/transformers/brand-transformers";
import { CleanCategory, transformTaxonomyCategories } from '@/transformers/category-transformer';
import { CleanLabel, transformTaxonomyLabels } from "@/transformers/label-transformers";
import { useQuery } from "@tanstack/react-query";

export function useCategorias(){  
  const response = useQuery({
    queryKey: ["categorias"],
    staleTime: 2_000, 
    queryFn: function () {
      return getCategoriesV3("Bebidas");
    },
  });

  return response;
}


export function useCategoria(id: string){  
  const response = useQuery({
    queryKey: ["categorias", id],
    staleTime: 5_000, 
    queryFn: function () {
      return getCategoriesV3("Bebidas"); //para la IA: esto hay que cambiarlo
    },
  });

  return response;
}
//////////////////////////////////////////////////////////////////


const ROOT_CATEGORIES = [
  "en:beverages", "en:snacks", "en:dairies", "en:groceries",
  "en:meats", "en:meals", "en:seafood", "en:sauces",
  "en:spreads", "en:frozen-foods", "en:breakfasts",
  "en:desserts", "en:sweet-snacks", "en:salty-snacks"
].join(",");

export function useAllCategorias() {
  return useQuery<any, Error, CleanCategory[]>({
    queryKey: ["categories-v2-taxonomy"],
    queryFn: async () => {
      const url = `https://world.openfoodfacts.org/api/v2/taxonomy?tagtype=categories&tags=${ROOT_CATEGORIES}&lc=es`;
      
      const response = await fetch(url, {
        headers: { "User-Agent": "UNTDF TNT 2026" },
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      return response.json();
    },
    // 🔥 Ahora usamos el transformador de manera elegante aquí
    select: transformTaxonomyCategories,
    staleTime: 1000 * 60 * 60 * 24, // Caché por 24 horas
  });
}


const ROOT_LABELS = [
  "en:organic",
  "en:vegan",
  "en:vegetarian",
  "en:gluten-free",
  "en:no-sugar",
  "en:no-added-sugar",
  "en:low-sugar",
  "en:gmo-free",
  "en:kosher",
  "en:halal",
  "en:no-preservatives",
  "en:no-colorings"
].join(",");

// 2. Creamos el hook personalizado para las etiquetas
export function useAllEtiquetas() {
  return useQuery<any, Error, CleanLabel[]>({
    queryKey: ["labels-v2-taxonomy"],
    queryFn: async () => {
      // Cambiamos 'tagtype=categories' por 'tagtype=labels'
      const url = `https://world.openfoodfacts.org/api/v2/taxonomy?tagtype=labels&tags=${ROOT_LABELS}&lc=es`;
      
      const response = await fetch(url, {
        headers: { "User-Agent": "UNTDF TNT 2026" },
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      return response.json();
    },
    select: transformTaxonomyLabels,
    staleTime: 1000 * 60 * 60 * 24, // Caché por 24 horas para no saturar la API
  });
}



// 1. Definimos las marcas principales (basadas en tus pruebas y el mockup de la entrega)
const ROOT_BRANDS = [
  "en:quaker",
  "en:bjorg",
  "en:jordans",
  "en:kellogg-s",
  "en:nestle",
  "en:oatly",
  "en:danone",
  "en:pepsico",
  "en:coca-cola"
].join(",");

// 2. Creamos el hook personalizado para las marcas
export function useAllMarcas() {
  return useQuery<any, Error, CleanBrand[]>({
    queryKey: ["brands-v2-taxonomy"],
    queryFn: async () => {
      // Cambiamos el tagtype a 'brands' y le pasamos nuestra lista
      const url = `https://world.openfoodfacts.org/api/v2/taxonomy?tagtype=brands&tags=${ROOT_BRANDS}&lc=es`;
      
      const response = await fetch(url, {
        headers: { "User-Agent": "UNTDF TNT 2026" },
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      return response.json();
    },
    select: transformTaxonomyBrands,
    staleTime: 1000 * 60 * 60 * 24, // Caché por 24 horas
  });
}