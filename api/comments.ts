import type { VercelRequest, VercelResponse } from "@vercel/node";
import { ObjectId } from "mongodb";
import client from "./_lib/mongodb";

interface CommentDocument {
    _id?: ObjectId;
    text: string;
    createdAt: Date;
}

export default async function handler(
    request: VercelRequest,
    response: VercelResponse,
) {
    try {
        const database = client.db(process.env.MONGODB_DATABASE || "my_app");
        const comments = database.collection<CommentDocument>("comments");

        if (request.method === "GET") {
            const result = await comments
                .find({})
                .sort({ createdAt: -1 })
                .limit(100)
                .toArray();

            return response.status(200).json(
                result.map((comment) => ({
                    id: comment._id?.toString(),
                    text: comment.text,
                    createdAt: comment.createdAt,
                })),
            );
        }

        if (request.method === "POST") {
            const text =
                typeof request.body?.text === "string"
                    ? request.body.text.trim()
                    : "";

            if (!text || text.length > 1_000) {
                return response.status(400).json({
                    error: "Text must contain 1 to 1000 characters",
                });
            }

            const document: CommentDocument = {
                text,
                createdAt: new Date(),
            };

            const result = await comments.insertOne(document);

            return response.status(201).json({
                id: result.insertedId.toString(),
                text: document.text,
                createdAt: document.createdAt,
            });
        }

        response.setHeader("Allow", "GET, POST");
        return response.status(405).json({ error: "Method not allowed" });
    } catch (error) {
        console.error("MongoDB request failed:", error);
        return response.status(500).json({ error: "Database request failed" });
    }
}
