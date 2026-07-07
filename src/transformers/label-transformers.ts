export interface CleanLabel {
  id: string;   // ej: "en:organic"
  name: string; // ej: "Orgánico"
}

export function transformTaxonomyLabels(data: any): CleanLabel[] {
  if (!data) return [];
  
  return Object.keys(data).map((key) => {
    const labelObj = data[key];
    return {
      id: key,
      // Buscamos el nombre traducido al español ('es'), sino usamos el inglés ('en') o el id puro
      name: labelObj.name?.es || labelObj.name?.en || key,
    };
  });
}