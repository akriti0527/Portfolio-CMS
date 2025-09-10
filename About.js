import mongoose from "mongoose";

const AboutSchema = new mongoose.Schema({
  name: String,
  bio: String,
  profileImage: String,
});

export default mongoose.model("About", AboutSchema);

