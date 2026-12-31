
import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client';

const databaseUrl = new URL(process.env.DATABASE_URL!);

const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: databaseUrl.pathname.replace('/', ''),
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const roles = [
    'SUPERADMIN',
    'ADMIN',
    'USER',
    'MODERATOR',
    'GUEST',
  ];

  for (const name of roles) {
    await prisma.roles.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log('Default roles created successfully!');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
