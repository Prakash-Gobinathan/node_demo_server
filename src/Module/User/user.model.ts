import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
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

const User = mongoose.model("User", userSchema);

export default User;