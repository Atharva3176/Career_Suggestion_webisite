import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose;
  }

  await mongoose.connect(uri);
  isConnected = true;
  return mongoose;
}
