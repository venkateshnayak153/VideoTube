import jwt from "jsonwebtoken"
import router from "./userRouter"
import { Router } from "express"
import { publishAVideo } from "../controllers/video.controller.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.js"

const videoRouter = Router()

videoRouter.route("/publish").post(
    verifyJWT,
    upload.fields([
        {
            name: "video",
            maxCount: 1
        },
        {
            name: "thumbnail",
            maxCount: 1
        }
    ]),
    publishAVideo
)
videoRouter.route("/").get(getAllVideos)
videoRouter.route("/:videoId").get(getVideoById)
export default videoRouter