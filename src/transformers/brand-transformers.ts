export interface CleanBrand {
  id: string;   // ej: "en:quaker"
  name: string; // ej: "Quaker"
}

export function transformTaxonomyBrands(data: any): CleanBrand[] {
  if (!data) return [];
  
  return Object.keys(data).map((key) => {
    const brandObj = data[key];
    return {
      id: key,
      // Si tiene traducción o formato limpio en español/inglés lo usa, si no, usa la clave original capitalizada
      name: brandObj.name?.es || brandObj.name?.en || key.replace("en:", "").toUpperCase(),
    };
  });
}