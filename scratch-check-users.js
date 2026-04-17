const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany();
  console.log("Users in DB:", users);

  if (users.length > 0) {
    const isPasswordValid = await bcrypt.compare("password", users[0].password);
    console.log("Is 'password' valid for first user?", isPasswordValid);
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
