export interface CleanCategory {
  id: string;
  name: string;
}

export const transformTaxonomyCategories = (data: any): CleanCategory[] => {
  if (!data || typeof data !== "object") return [];

  return Object.entries(data).map(([key, value]: [string, any]) => {
    // Prioriza el nombre traducido al español, de lo contrario inglés o el ID limpio
    const name = value.name?.es || value.name?.en || key.split(":").pop() || key;
    return {
      id: key,
      name: name,
    };
  });
};