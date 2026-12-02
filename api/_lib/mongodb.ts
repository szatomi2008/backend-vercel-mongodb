import { MongoClient, type MongoClientOptions } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

const uri = process.env.MONGO_STORAGE_MONGODB_URI;

if (!uri) {
    throw new Error("MONGO_STORAGE_MONGODB_URI is not configured");
}

const options: MongoClientOptions = {
    appName: "vite-vercel-mongodb",
    maxIdleTimeMS: 5_000,
};

declare global {
    var mongoClient: MongoClient | undefined;
}

const client = globalThis.mongoClient ?? new MongoClient(uri, options);

if (!globalThis.mongoClient) {
    attachDatabasePool(client);
    globalThis.mongoClient = client;
}

export default client;
