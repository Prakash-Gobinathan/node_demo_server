import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    unique: true,
  },

  passWord: {
    type: String,
    required: true,
  },
});


export const auth = mongoose.model("user", authSchema);
