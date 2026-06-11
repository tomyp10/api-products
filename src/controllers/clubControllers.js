import { Club } from "../models/ClubModel.js";

const getClubs = async (req, res) => {
  try {
    const userLogged = req.userLogged
    const filterClubs = await Club.find({ userId: userLogged.id }, { userId: 0 })
    res.json({
      success: true,
      data: filterClubs,
      message: "Clubs fetched successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error fetching clubs" })
  }
}

const getClub = async (req, res) => {
  try {
    const id = req.params.id
    if (!foundClub) {
      return res.status(404).json({
        success: false,
        error: "Club not found"
      })
    }
  } catch (error) {
    res.status(400).json({ error: "Invalid ID format" })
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

    if (club.userId.toString() !== userLogged.id) {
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

    if (club.userId.toString() !== userLogged.id) {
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

export { getClubs, getClub, createClub, updateClub, deleteClub }
