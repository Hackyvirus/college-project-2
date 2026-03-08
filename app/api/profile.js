import clientPromise from "@/lib/mongodb";

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("your-db-name");

  if (req.method === "GET") {
    const userId = req.headers["x-user-id"] || "guest"; // Replace with real auth later
    const data = await db.collection("profiles").findOne({ userId });
    return res.status(200).json(data);
  }

  if (req.method === "POST") {
    const { name, familyCount } = req.body;
    const userId = req.headers["x-user-id"] || "guest";

    if (typeof name !== "string" || isNaN(Number(familyCount))) {
      return res.status(400).json({ error: "Invalid input" });
    }

    const doc = { userId, name, familyCount: Number(familyCount), updatedAt: new Date() };
    await db.collection("profiles").updateOne({ userId }, { $set: doc }, { upsert: true });
    return res.status(200).json({ success: true });
  }

  res.status(405).end();
}
