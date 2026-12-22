const { MongoClient } = require("mongodb");
async function check() {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const db = client.db("groupchat");
  const cols = await db.listCollections().toArray();
  console.log("Database: groupchat");
  console.log("Collections:", cols.map(c => c.name));
  const docs = await db.collection("messages").find().toArray();
  console.log("Documents in 'messages':", docs.length);
  console.log(docs);
  await client.close();
}
check();
