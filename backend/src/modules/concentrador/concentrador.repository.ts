import prisma from '@/config/prismaClient.js';




const findByApiKey = async (apiKey: string) => {
    return prisma.concentrador.findUnique({ where: { apiKey } });
};

export default {
    findByApiKey,
};
