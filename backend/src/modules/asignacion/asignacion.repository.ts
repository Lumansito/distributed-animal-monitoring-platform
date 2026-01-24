import prisma from "@/config/prismaClient.js";


const getActiveAsignacionByNodoId = async (nodoId: string) => {
    return prisma.animalNodo.findFirst({
        where: {
            nodoId,
            fechaDesasignacion: null
        },
        orderBy: {
            fechaAsignacion: 'desc'
        }
    });
};

export default {
    getActiveAsignacionByNodoId,
};