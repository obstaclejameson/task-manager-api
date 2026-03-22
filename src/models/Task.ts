import mongoose, { Document, Schema } from "mongoose";

export interface ITask extends Document {
  name: string;
  description?: string;
  status: "todo" | "in-progress" | "done";
  project: mongoose.Types.ObjectId;
}

const TaskSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model<ITask>("Task", TaskSchema);
