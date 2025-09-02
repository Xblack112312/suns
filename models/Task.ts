import { Document, Schema, models, model } from "mongoose";

interface ITaskItem {
  title: string;
  completed: boolean;
  expireDate: Date;
  color?: string;
  fontWeight?: string;
  textcolor?: string;
  bgt?: string;
}

export interface ITasks extends Document {
  name: string;
  tasks: ITaskItem[];
  email: string;
}

const TaskItemSchema = new Schema<ITaskItem>({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  expireDate: { type: Date, required: true },
  color: { type: String, default: "#ffffff" },       // ✅ fixed typo
  fontWeight: { type: String, default: "normal" },   // e.g., "normal", "bold", "500"
  textcolor: { type: String, default: "#000000" },
  bgt: { type: String, default: "" },                // background behind the text
});

const TaskSchema = new Schema<ITasks>(
  {
    name: { type: String, required: true },
    tasks: { type: [TaskItemSchema], default: [] }, // ✅ embedded array of task items
    email: { type: String, required: true },
  },
  { timestamps: true }
);

const Task = models.Task || model<ITasks>("Task", TaskSchema);
export default Task;
