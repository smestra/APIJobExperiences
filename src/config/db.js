import mongoose from "mongoose";

export const mongoConnect = async () => {
  const MONGO_URL = process.env.MONGO_URL;

  if (!MONGO_URL) {
    throw new Error(" MONGO_URL no está definida en el archivo .env");
  }

  try {
    console.log(" Conectando a MongoDB...");
    await mongoose.connect(MONGO_URL, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(" Conectado a MongoDB");
  } catch (error) {
    console.error(" Error conectando a MongoDB:", error.message);
    throw error;
  }
};

