import "dotenv/config";
import prisma from "./prismaClient.js";
async function main() {
  console.log("Start seeding...");

  // Clear existing data (order matters due to FKs)
  await prisma.lectura.deleteMany();
  await prisma.animalNodo.deleteMany();
  await prisma.concentrador.deleteMany();
  await prisma.nodo.deleteMany();
  await prisma.animal.deleteMany();

  // Create animals (schema has `raza`)
  const animals = [] as any[];
  for (let i = 1; i <= 10; i++) {
    const a = await prisma.animal.create({
      data: {
        raza: i % 2 === 0 ? "Holstein" : "Merino",
      },
    });
    animals.push(a);
  }

  // Create nodos (schema has `estado`)
  const nodos = [] as any[];
  for (let i = 1; i <= 10; i++) {
    const data: any = {
      estado: i % 2 === 0 ? "online" : "offline",
    };
    if (i === 1) data.id = "0a2ee796-c97c-4653-897c-2f58d221ff77";

    const n = await prisma.nodo.create({
      data,
    });
    nodos.push(n);
  }

  // Create concentradores (required by Lectura)
  const concentradores = [] as any[];
  for (let i = 1; i <= 3; i++) {
    const c = await prisma.concentrador.create({
      data: {
        nombre: `Concentrador ${i}`,
        estado: "active",
        ubicacion: `Ubicacion ${i}`,
        apiKey: i === 1 ? "123456" : `APIKEY-${i}-${Date.now()}`,
      },
    });
    concentradores.push(c);
  }

  // Create asignaciones (AnimalNodo): pair each nodo with an animal (1:1)
  const asignaciones = [] as any[];
  for (let i = 0; i < 10; i++) {
    const asg = await prisma.animalNodo.create({
      data: {
        nodoId: nodos[i].id,
        animalId: animals[i].id,
        fechaAsignacion: new Date(),
      },
    });
    asignaciones.push(asg);
  }

  // Create 20 lecturas randomly associated to asignaciones
  const lecturas = [] as any[];
  for (let i = 1; i <= 20; i++) {
    const aIdx = Math.floor(Math.random() * asignaciones.length);
    const cIdx = Math.floor(Math.random() * concentradores.length);
    const fecha = new Date(
      Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24),
    );
    const lectura = await prisma.lectura.create({
      data: {
        asignacionId: asignaciones[aIdx].id,
        concentradorId: concentradores[cIdx].id,
        contenido: {
          temperatura: parseFloat((36 + Math.random() * 4).toFixed(2)),
          bateria: Math.floor(Math.random() * 100),
        },
        fechaHoraLectura: fecha,
      },
    });
    lecturas.push(lectura);
  }

  console.log(
    `Created ${animals.length} animals, ${nodos.length} nodos, ${asignaciones.length} asignaciones, ${lecturas.length} lecturas`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
