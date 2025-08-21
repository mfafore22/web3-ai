import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String }, // you can add 'required: true' if you want
    username: { type: String },
    wallet: { type: String }, // for web3 wallet address
  },
  { timestamps: true }
);

// This line ensures the model is not compiled twice during hot-reload
export default mongoose.models.User || mongoose.model('User', userSchema);
