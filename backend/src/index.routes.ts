import lecturaRoutes from "./modules/lectura/lectura.routes.js";
import nodoRoutes from "./modules/nodo/nodo.routes.js";
import animalRoutes from "./modules/animal/animal.routes.js";
import concentradorRoutes from "./modules/concentrador/concentrador.routes.js";

export default function registerRoutes(app: any) {
  app.use("/lecturas", lecturaRoutes);
  app.use("/nodos", nodoRoutes);
  app.use("/animales", animalRoutes);
  app.use("/concentradores", concentradorRoutes);
}
