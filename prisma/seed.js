const { PrismaClient } = require("@prisma/client");
const argon2 = require("argon2"); // <-- use argon2

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await argon2.hash("AdminPassword123"); // <-- hash with argon2

  const user = await prisma.user.create({
    data: {
      email: "admin@example.com",
      passwordHash: hashedPassword,
      accountType: "PERMANENT",
      active: true,
    },
  });

  console.log("✅ Admin user created:", user.email);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
