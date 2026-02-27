import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    text: { 
      type: String, 
      required: [true, "Todo text is required"],
      trim: true,
      maxlength: [200, "Todo text cannot exceed 200 characters"]
    },
    
    image: {
      type: String,
      required: false
    },
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Todo", todoSchema);
