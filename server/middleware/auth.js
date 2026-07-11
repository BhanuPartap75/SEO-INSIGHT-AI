const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization ||
            req.headers.Authorization;

        if (!authHeader?.startsWith("Bearer ")) {

            return res.status(401).json({
                success: false,
                message: "No access token"
            });

        }

        const token = authHeader.split(" ")[1];

        jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET,
            (err, decoded) => {

                if (err) {

                    return res.status(403).json({
                        success: false,
                        message: "Invalid Access Token"
                    });

                }

                req.userId = decoded.id;

                next();

            }
        );

    } catch (err) {

        console.error(err.message);

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });

    }

};

module.exports = auth;