const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URI);

const Message = mongoose.model("Message", new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}));

async function test() {
  try {
    await Message.create({ sender: "Student4" });   // text is missing
  } catch (err) {
    console.log("Error name:", err.name);
    console.log("Error message:", err.message);
  }
  mongoose.connection.close();
}
test();
