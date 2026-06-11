import { Router } from "express";
import { getClubs, getClub, createClub, updateClub, deleteClub } from "../controllers/clubControllers.js";

const ClubRouter = Router()

ClubRouter.get("/", getClubs)
ClubRouter.get("/:id", getClub)
ClubRouter.post("/", createClub)
ClubRouter.put("/:id", updateClub)
ClubRouter.delete("/:id", deleteClub)

export { ClubRouter }




