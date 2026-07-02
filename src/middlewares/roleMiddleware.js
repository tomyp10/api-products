const roleMiddleware = (role) => {
  return (req, res, next) => {
    if (req.userLogged.role !== role) {
      return res.status(403).json({
        success: false,
        error: "Forbidden"
      })
    }

    next()
  }
}

export { roleMiddleware }