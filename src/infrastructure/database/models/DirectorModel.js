import mongoose from "mongoose";

const directorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  nacionalidad: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Director", directorSchema);
