import { Router } from "express";
import {
    getCurrentUser,
    changeCurrentUserPassword,
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken
} from "../controllers/user.controler.js";
import { upload } from "../middlewares/multer.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
);

router.route("/login").post(loginUser);
router.route("/refresh-token").post(refreshAccessToken);

// Secured routes
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/current-user").get(verifyJWT, getCurrentUser);
router.route("/change-password").post(verifyJWT, changeCurrentUserPassword);
router.route("/updateAccountDetails").patch(verifyJWT, updateAccountdetails);
router.route("/updateProfileImage").patch(verifyJWT, upload.single("avatar"), updateProfileImage);
router.route("/updateCoverImage").patch(verifyJWT, upload.single("coverImage"), updateCoverImage);
export default router;