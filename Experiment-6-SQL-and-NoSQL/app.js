const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI);

const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model("Message", messageSchema);

async function demo() {
  await Message.deleteMany({});          // start with an empty collection

  // CREATE
  console.log("--- CREATE ---");
  const msg = await Message.create({
    sender: "Student1",
    text: "Hello everyone!"
  });
  console.log("Created:", msg);
  await Message.create({ sender: "Student2", text: "Hi Student1!" });
  await Message.create({ sender: "Student3", text: "Good morning all" });

  // READ
  console.log("--- READ ---");
  const messages = await Message.find();
  console.log("All messages:", messages);
  console.log("Total messages:", messages.length);

  // UPDATE
  console.log("--- UPDATE ---");
  await Message.findByIdAndUpdate(msg._id, {
    text: "Hello everyone! Updated."
  });
  const updated = await Message.findById(msg._id);
  console.log("After update:", updated);

  // DELETE
  console.log("--- DELETE ---");
  await Message.findByIdAndDelete(msg._id);
  const left = await Message.find();
  console.log("Messages left:", left.length);
  console.log(left);

  mongoose.connection.close();
}

demo().catch(console.error);
