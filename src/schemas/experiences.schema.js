import mongoose, {Schema, Document} from "mongoose";

const experienceSchema = new Schema({
    nombre: {type: String, required: true},
    cargo: {type: String, required: true},
    empresa: {type: String, required: true},
    fechaInicio: {type: Date, required: true},
    fechaFin: {type: Date, required: true},
    descripcion: {type: String, required: false},
    studentCode: {type: Number, required: true}
});

export const Experience = mongoose.model("Experience", experienceSchema);