import express from 'express'
import { connectDb } from './config/mongoDbConnection.js';
import { ClubRouter } from './routes/clubRouter.js';
import { AuthRouter } from './routes/authRouter.js';
import { authMiddleware } from './middlewares/authMiddleware.js';
import cors from "cors"
import { config } from 'dotenv';
import { loggerMiddleware } from './middlewares/loggerMiddleware.js';
config()

const PORT = process.env.PORT

const server = express()
server.use(express.json())
server.use(cors())
server.use(loggerMiddleware)

server.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API REST con Express y MongoDB"
  })
})
server.use("/api/clubes", authMiddleware, ClubRouter)
server.use("/api/auth", AuthRouter)

server.listen(PORT, () => {
  connectDb()
  console.log(`Servidor en escucha por el puerto http://localhost:${PORT}`)
})

export { server }