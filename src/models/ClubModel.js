import { Schema, model } from "mongoose"

const clubSchema = new Schema({
  nombre: { type: String, required: true },
  fundacion: { type: Number, default: 0 },
  pais: { type: String, default: "Sin categoria" },
  localidad: { type: String, default: "País desconocido" },
  estadio: { type: String, default: "No tiene estadio propio" },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, {
  versionKey: false,
  timestamps: true
})

const Club = model("Club", clubSchema)

export { Club }


