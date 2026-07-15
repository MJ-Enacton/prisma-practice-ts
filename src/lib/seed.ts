import { prisma } from "../config/prisma.js";

async function main() {
  console.log("Seeding database...");

  const user = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: {
      name: "Alice",
      email: "alice@example.com",
      posts: {
        create: [
          {
            title: "My First Post",
            content: "This is my very first post content.",
          },
          {
            title: "Hello World",
            content: "Another post to test the seeding process.",
          }
        ],
      },
    },
  });

  console.log("Created/Updated user:", user);
  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  });
