// src/cloudinary.js
const CLOUDINARY_CONFIG = {
  cloudName: 'dqb4e4ttg',
  uploadPreset: 'ruiongiv'
}

export const uploadToCloudinary = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset)

  const resourceType = file.type.startsWith('audio/') ? 'video' : 'image'

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/${resourceType}/upload`,
    {
      method: 'POST',
      body: formData
    }
  )

  const data = await response.json()

  if (data.error) {
    throw new Error(data.error.message)
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
    duration: data.duration || 0
  }
}

export default CLOUDINARY_CONFIG