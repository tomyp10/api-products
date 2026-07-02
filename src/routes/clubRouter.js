import { Router } from "express";
import { getClubs, getAllClubs, getClub, createClub, updateClub, deleteClub } from "../controllers/clubControllers.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { createClubSchema, updateClubSchema } from "../schemas/clubSchema.js";

const ClubRouter = Router()

ClubRouter.get("/all", roleMiddleware("admin"), getAllClubs)
ClubRouter.get("/", getClubs)
ClubRouter.get("/:id", getClub)
ClubRouter.post("/", validate(createClubSchema), createClub)
ClubRouter.put("/:id", validate(updateClubSchema), updateClub)
ClubRouter.delete("/:id", deleteClub)

export { ClubRouter }