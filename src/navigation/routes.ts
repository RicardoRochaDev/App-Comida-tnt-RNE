
export const ROUTES = {
  HOME: "/",
  FAVORITO: "/favorito",
  BUSQUEDA: "/busqueda",
  CATEGORIA: "/categoria/[id]",
  //DETALLE: "/detalle/[id]",
  DETALLE: "/categoria/detalle/[id]",
  CAMERA: "/camera",
  //DETALLE: "/categoria/[id]/detalle/[id]",
  //CATEGORIA: "/categoria/[nombre]",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];