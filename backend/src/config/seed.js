const dotenv = require("dotenv");
const connectDB = require("./db");
const Product = require("../models/Product");
const User = require("../models/User");

dotenv.config();

const products = [
  {
    name: "Auriculares Bluetooth Pro",
    description: "Auriculares inalámbricos con cancelación de ruido y 30h de batería.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    category: "Electrónica",
    stock: 25,
    rating: 4.5,
    featured: true,
  },
  {
    name: "Smartwatch Series X",
    description: "Reloj inteligente con monitor de ritmo cardíaco y GPS integrado.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    category: "Electrónica",
    stock: 15,
    rating: 4.7,
    featured: true,
  },
  {
    name: "Mochila Urbana",
    description: "Mochila resistente al agua con compartimento para laptop de 15 pulgadas.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    category: "Accesorios",
    stock: 40,
    rating: 4.3,
    featured: false,
  },
  {
    name: "Zapatillas Running Air",
    description: "Zapatillas deportivas ultraligeras con suela de alta amortiguación.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    category: "Calzado",
    stock: 30,
    rating: 4.6,
    featured: true,
  },
  {
    name: "Lámpara LED de Escritorio",
    description: "Lámpara regulable con puerto USB y temperatura de luz ajustable.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    category: "Hogar",
    stock: 50,
    rating: 4.1,
    featured: false,
  },
  {
    name: "Cámara Instantánea Retro",
    description: "Cámara de impresión instantánea con diseño vintage y flash integrado.",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=600",
    category: "Electrónica",
    stock: 12,
    rating: 4.4,
    featured: true,
  },
  {
    name: "Set de Tazas de Cerámica",
    description: "Juego de 4 tazas artesanales de cerámica, ideales para café o té.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    category: "Hogar",
    stock: 60,
    rating: 4.2,
    featured: false,
  },
  {
    name: "Chaqueta Impermeable",
    description: "Chaqueta ligera resistente al agua, ideal para actividades al aire libre.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    category: "Ropa",
    stock: 20,
    rating: 4.3,
    featured: false,
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await User.deleteMany();

    await Product.insertMany(products);

    await User.create({
      name: "Administrador",
      email: "admin@demo.com",
      password: "admin123",
      role: "admin",
    });

    await User.create({
      name: "Usuario Demo",
      email: "user@demo.com",
      password: "user123",
      role: "user",
    });

    console.log("Datos importados correctamente");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
