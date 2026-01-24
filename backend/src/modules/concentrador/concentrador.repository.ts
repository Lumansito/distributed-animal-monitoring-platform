import prisma from '@/config/prismaClient.js';

const findByApiKey = async (apiKey: string) => {
    return prisma.concentrador.findUnique({ where: { apiKey } });
};

const getAll = async () => {
    return prisma.concentrador.findMany(
        {
            omit: {
                apiKey: true
            }
        }
    );
};

export default {
    findByApiKey,
    getAll,
};
