import { ApiError } from "../utils/apierror.js"
import { User } from "../models/users.models.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/apiresponse.js"
import jwt from "jsonwebtoken"

const publishAVideo = asyncHandler(async (req, res) => {
    const { title, desc, tags } = req.body

    if (
        [title, desc].some(
            (field) => !field || (typeof field === "string" && field.trim() === "")
        )
    ) {
        throw new ApiError(400, "All fields are required")
    }

    const videoLocalPath = req.files?.video?.[0]?.path

    if (!videoLocalPath) {
        throw new ApiError(400, "Video file is required")
    } 
    
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path

    if (!thumbnailLocalPath) {
        throw new ApiError(400, "Thumbnail file is required")
    } 

    const videoUploadResponse = await uploadOnCloudinary(videoLocalPath)
    const thumbnailUploadResponse = await uploadOnCloudinary(thumbnailLocalPath)

    if (!videoUploadResponse || !thumbnailUploadResponse) {
        throw new ApiError(500, "Failed to upload video or thumbnail to Cloudinary")
    }

    const newVideo = new Video({
        videoFile: videoUploadResponse.url,
        thumbnail: thumbnailUploadResponse.url,
        title,
        description: desc,
        duration: videoUploadResponse.duration,
        owner: req.user._id
    })

    await newVideo.save()

    res.status(201).json(new ApiResponse(true, "Video published successfully", newVideo))
})

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params

    if (!videoId) {
        throw new ApiError(400, "Video ID is required")
    }

    const video = await Video.findById(videoId).populate("owner", "username avatar")
    
    if (!video) {
        throw new ApiError(404, "Video not found")
    }   
    res.status(200).json(new ApiResponse(true, "Video fetched successfully", video))
})

const getAllVideos = asyncHandler(async (req, res) => {
    const videos = await Video.find(
       { isPublished: true}
    ).populate("owner", "username avatar").sort({ createdAt: -1 })
    res.status(200).json(new ApiResponse(200, "Videos fetched successfully", videos))
})
export {
    publishAVideo,
    getVideoById,
    getAllVideos
}
