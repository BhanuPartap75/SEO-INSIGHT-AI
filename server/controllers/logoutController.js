const User = require("../models/user");

const logout = async (req, res) => {
    try {

        const cookies = req.cookies;

        if (!cookies?.jwt) {
            return res.sendStatus(204);
        }

        const refreshToken = cookies.jwt;

        const user = await User.findOne({ refreshToken });

        if (!user) {

            res.clearCookie("jwt", {
                httpOnly: true,
                secure: false,
                sameSite: "Lax"
            });

            return res.sendStatus(204);
        }

        user.refreshToken = "";

        await user.save();

        res.clearCookie("jwt", {
            httpOnly: true,
            secure: false,
            sameSite: "Lax"
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });

    } catch (err) {

        console.error("Logout error:", err.message);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    logout
};