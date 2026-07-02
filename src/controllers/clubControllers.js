import { Club } from "../models/ClubModel.js";

const getClubs = async (req, res) => {
  try {
    const userLogged = req.userLogged

    const { page = 1, limit = 10, sort, filter } = req.query

    const query = {
      userId: userLogged.id
    }

    if (filter) {
      const [field, value] = filter.split(":")

      query[field] = value
    }

    let clubsQuery = Club.find(query, { userId: 0 })

    if (sort) {
      clubsQuery = clubsQuery.sort({
        nombre: sort === "asc" ? 1 : -1
      })
    }

    const clubs = await clubsQuery
      .skip((page - 1) * limit)
      .limit(Number(limit))

    res.json({
      success: true,
      data: clubs,
      message: "Clubs fetched successfully"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error fetching clubs"
    })
  }
}

const getAllClubs = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort, filter } = req.query

    const query = {}

    if (filter) {
      const [field, value] = filter.split(":")

      query[field] = value
    }

    let clubsQuery = Club.find(query, { userId: 0 })

    if (sort) {
      clubsQuery = clubsQuery.sort({
        nombre: sort === "asc" ? 1 : -1
      })
    }

    const clubs = await clubsQuery
      .skip((page - 1) * limit)
      .limit(Number(limit))

    res.json({
      success: true,
      data: clubs,
      message: "All clubs fetched successfully"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Error fetching clubs"
    })
  }
}

const getClub = async (req, res) => {
  try {
    const { id } = req.params
    const userLogged = req.userLogged

    const foundClub = await Club.findById(id)

    if (!foundClub) {
      return res.status(404).json({
        success: false,
        error: "Club not found"
      })
    }

    if (
      foundClub.userId.toString() !== userLogged.id &&
      userLogged.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        error: "Forbidden"
      })
    }

    const publicDataClub = foundClub.toObject()
    delete publicDataClub.userId

    res.json({
      success: true,
      data: publicDataClub,
      message: "Club fetched successfully"
    })

  } catch (error) {
    res.status(400).json({
      success: false,
      error: "Invalid ID format"
    })
  }
}

const createClub = async (req, res) => {
  try {
    const body = req.body
    const userLogged = req.userLogged

    const newClub = await Club.create({
      nombre: body.nombre,
      fundacion: body.fundacion,
      pais: body.pais,
      localidad: body.localidad,
      estadio: body.estadio,
      userId: userLogged.id
    })

    newClub.save()

    // destructuring para eliminar el userId del objeto clubo y quedarnos con el resto de la data
    const { userId, ...publicDataClub } = newClub.toObject()

    res.json({
      success: true,
      data: publicDataClub,
      message: "Club created successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error creating club" })
  }
}

const updateClub = async (req, res) => {
  try {
    const { id } = req.params
    const body = req.body
    const userLogged = req.userLogged

    const club = await Club.findById(id)

    if (!club) {
      return res.status(404).json({
        success: false,
        error: "Club not found"
      })
    }

    if (
      club.userId.toString() !== userLogged.id &&
      userLogged.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        error: "Forbidden"
      })
    }

    const updatedClub = await Club.findByIdAndUpdate(
      id,
      {
        ...body,
      },
      {
        new: true,
        projection: { userId: 0 }
      }
    )

    res.json({
      success: true,
      data: updatedClub,
      message: "Club updated successfully"
    })

  } catch (error) {
    res.status(400).json({
      success: false,
      error: "Invalid ID format"
    })
  }
}

const deleteClub = async (req, res) => {
  try {
    const { id } = req.params
    const userLogged = req.userLogged

    const club = await Club.findById(id)

    if (!club) {
      return res.status(404).json({
        success: false,
        error: "Club not found"
      })
    }

    if (
      club.userId.toString() !== userLogged.id &&
      userLogged.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        error: "Forbidden"
      })
    }

    const deletedClub = await Club.findByIdAndDelete(id)

    const publicDataClub = deletedClub.toObject()
    delete publicDataClub.userId

    res.json({
      success: true,
      data: publicDataClub,
      message: "Club deleted successfully"
    })

  } catch (error) {
    res.status(400).json({
      success: false,
      error: "Invalid ID format"
    })
  }
}

export { getClubs, getAllClubs, getClub, createClub, updateClub, deleteClub }
