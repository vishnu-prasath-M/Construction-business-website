import express from 'express'
import { uploadMiddleware, handleUpload } from '../controllers/uploadController.js'

const router = express.Router()

router.post('/', (req, res, next) => {
  uploadMiddleware(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message })
    return handleUpload(req, res)
  })
})

export default router
