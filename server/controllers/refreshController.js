const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { generateAccessToken } = require("./authController");

const handleRefreshToken = async (req, res) => {

    try {

        const cookies = req.cookies;

        if (!cookies?.jwt) {

            return res.sendStatus(401);

        }

        const refreshToken = cookies.jwt;

        const user = await User.findOne({
            refreshToken
        });

        if (!user) {

            return res.sendStatus(403);

        }

        jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET,
            (err, decoded) => {

                if (
                    err ||
                    user._id.toString() !== decoded.id
                ) {

                    return res.sendStatus(403);

                }

                const accessToken =
                    generateAccessToken(user._id);

                return res.status(200).json({
                  success: true,
                    accessToken
                });

            }
        );

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

module.exports = {
    handleRefreshToken
};