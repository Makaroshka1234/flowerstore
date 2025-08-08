import { PrismaClient } from "@prisma/client"



const prisma = new PrismaClient();



export default async function getFlowers() {
const flowers = await prisma.flowers.findMany();
return flowers
};