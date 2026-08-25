import mongoose from "mongoose";

const allUserSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    unique: true,
  },

  passWord: {
    type: String,
    required: true,
  },

  age: {
    type: Number,
  },

  address: {
    type: String,
  },
});

export const allUsers = mongoose.model("User", allUserSchema);
