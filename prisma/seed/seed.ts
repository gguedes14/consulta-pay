/* eslint-disable no-console */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const professionals = [
  {
    name: 'John Doe',
    specialty: 'Cardiology',
    priceInCents: 10000,
  },
  {
    name: 'Jane Smith',
    specialty: 'Dermatology',
    priceInCents: 8000,
  },
  {
    name: 'Michael Johnson',
    specialty: 'Pediatrics',
    priceInCents: 9000,
  },
  {
    name: 'Emily Davis',
    specialty: 'Orthopedics',
    priceInCents: 12000,
  },
];

async function main() {
  for (const professional of professionals) {
    await prisma.professional.create({
      data: professional,
    });
  }
}

main()
  .then(() => {
    console.log('Seed data inserted successfully.');
  })
  .catch((error) => {
    console.error('Error inserting seed data:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
