import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username: {type: String, required: true},
    email: {type: String, unique: true, required: true},
    image: {type: String, required: true},
    credits: {type: Number, required: true, default: 100}

}, {
    timestamps: true
})

const User = mongoose.model("User", userSchema);
export default User