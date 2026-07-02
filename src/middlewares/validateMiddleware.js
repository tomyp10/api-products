const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error.issues[0].message
      })
    }

    next()
  }
}

export { validate }