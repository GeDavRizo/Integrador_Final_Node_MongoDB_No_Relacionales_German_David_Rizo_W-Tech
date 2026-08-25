// Este archivo contiene el modelo de datos para los issues en la base de datos MongoDB. (para mi: Issues representan problemas o incidencias reportadas por los usuarios y están asociados a un usuario específico).

import { Model, Schema, Types, model } from "mongoose";

export interface IIssue {
  title: string;
  description: string;
  priority: number;
  user: Types.ObjectId;
  createdAt: Date;
}

const issueSchema = new Schema<IIssue>({
  title: {
    type: String,
    required: [true, "El título es obligatorio"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "La descripción es obligatoria"],
    trim: true,
  },
  priority: {
    type: Number,
    required: [true, "La prioridad es obligatoria"],
    min: 1,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Issue: Model<IIssue> = model<IIssue>("Issue", issueSchema);

export default Issue;
