import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

const TOTAL_DATA = 5000;

function productSeeder() {
  const products = Array.from({ length: TOTAL_DATA }).map(() => ({
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: parseInt(faker.commerce.price({ min: 10000, max: 50000000 })),
    stock_quantity: faker.number.int({ min: 0, max: 100 }),
  }));

  return prisma.product.createMany({
    data: products,
    skipDuplicates: true,
  });
}

async function main() {
  await productSeeder();

  console.log(`Seeding selesai: ${TOTAL_DATA} data ditambahkan`);
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
