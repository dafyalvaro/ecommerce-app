import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "elektronik" },
      update: {},
      create: { name: "Elektronik", slug: "elektronik" },
    }),
    prisma.category.upsert({
      where: { slug: "fashion" },
      update: {},
      create: { name: "Fashion", slug: "fashion" },
    }),
    prisma.category.upsert({
      where: { slug: "rumah-tangga" },
      update: {},
      create: { name: "Rumah Tangga", slug: "rumah-tangga" },
    }),
    prisma.category.upsert({
      where: { slug: "olahraga" },
      update: {},
      create: { name: "Olahraga", slug: "olahraga" },
    }),
    prisma.category.upsert({
      where: { slug: "buku" },
      update: {},
      create: { name: "Buku", slug: "buku" },
    }),
  ]);

  const [elektronik, fashion, rumahTangga, olahraga, buku] = categories;

  // Create products
  const products = [
    {
      name: "Smartphone Android 5G",
      slug: "smartphone-android-5g",
      description:
        "Smartphone canggih dengan teknologi 5G, layar AMOLED 6.7 inch, baterai 5000mAh, kamera 108MP, dan RAM 12GB. Performa tinggi untuk kebutuhan sehari-hari Anda.",
      price: 4999000,
      stock: 25,
      categoryId: elektronik.id,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      name: "Laptop Gaming RTX 4060",
      slug: "laptop-gaming-rtx-4060",
      description:
        "Laptop gaming dengan GPU NVIDIA RTX 4060, CPU Intel Core i7 Gen 13, RAM 16GB DDR5, SSD 512GB NVMe. Cocok untuk gaming dan desain grafis.",
      price: 18500000,
      stock: 10,
      categoryId: elektronik.id,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      name: "True Wireless Earbuds Pro",
      slug: "true-wireless-earbuds-pro",
      description:
        "Earbuds nirkabel dengan Active Noise Cancellation, konektivitas Bluetooth 5.3, tahan air IPX5, dan daya tahan baterai 36 jam.",
      price: 899000,
      stock: 50,
      categoryId: elektronik.id,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
    },
    {
      name: "Smartwatch Fitness Tracker",
      slug: "smartwatch-fitness-tracker",
      description:
        "Smartwatch dengan monitoring detak jantung, SpO2, GPS, 100+ mode olahraga, layar AMOLED 1.96 inch, dan baterai 14 hari.",
      price: 1299000,
      stock: 30,
      categoryId: elektronik.id,
      image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500",
    },
    {
      name: "Kaos Premium Pria",
      slug: "kaos-premium-pria",
      description:
        "Kaos premium dari bahan cotton combed 30s, nyaman dipakai seharian, tersedia berbagai warna, tersedia ukuran S-XXL.",
      price: 129000,
      stock: 100,
      categoryId: fashion.id,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500",
    },
    {
      name: "Sepatu Sneakers Kasual",
      slug: "sepatu-sneakers-kasual",
      description:
        "Sneakers kasual dengan sol karet anti-slip, bahan canvas premium, desain minimalis cocok untuk berbagai outfit.",
      price: 389000,
      stock: 40,
      categoryId: fashion.id,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      name: "Jaket Hoodie Fleece",
      slug: "jaket-hoodie-fleece",
      description:
        "Hoodie fleece hangat dengan bahan berkualitas, ada kantong depan, cocok untuk cuaca dingin dan aktivitas outdoor.",
      price: 279000,
      stock: 60,
      categoryId: fashion.id,
      image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500",
    },
    {
      name: "Set Peralatan Masak 5in1",
      slug: "set-peralatan-masak-5in1",
      description:
        "Set panci dan wajan anti lengket berkualitas tinggi, terdiri dari 5 piece, cocok untuk kompor gas dan induksi.",
      price: 499000,
      stock: 20,
      categoryId: rumahTangga.id,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500",
    },
    {
      name: "Blender Portable Mini",
      slug: "blender-portable-mini",
      description:
        "Blender portable dengan baterai 2000mAh, bisa buat jus buah dan sayuran kapan saja, mudah dibawa kemana-mana.",
      price: 199000,
      stock: 35,
      categoryId: rumahTangga.id,
      image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500",
    },
    {
      name: "Sepatu Lari Running Pro",
      slug: "sepatu-lari-running-pro",
      description:
        "Sepatu lari dengan teknologi cushioning terbaru, ringan dan bernapas, cocok untuk lari di berbagai medan.",
      price: 699000,
      stock: 45,
      categoryId: olahraga.id,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      name: "Yoga Mat Premium Non-Slip",
      slug: "yoga-mat-premium",
      description:
        "Matras yoga premium anti-slip tebal 6mm, bahan TPE ramah lingkungan, mudah dibersihkan dan dibawa.",
      price: 249000,
      stock: 55,
      categoryId: olahraga.id,
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    },
    {
      name: "Clean Code: Robert C. Martin",
      slug: "buku-clean-code",
      description:
        "Buku wajib bagi programmer yang ingin menulis kode bersih, mudah dipelihara, dan profesional. Versi terjemahan Indonesia.",
      price: 189000,
      stock: 30,
      categoryId: buku.id,
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  // Create demo user
  const hashedPassword = await bcrypt.hash("password123", 12);
  await prisma.user.upsert({
    where: { email: "demo@tokokita.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@tokokita.com",
      password: hashedPassword,
    },
  });

  console.log("Seeding selesai!");
  console.log("Demo account: demo@tokokita.com / password123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
