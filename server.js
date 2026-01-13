const express = require("express");
const bodyParser = require("body-parser");
const otplib = require("otplib");
const qrcode = require("qrcode");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public")); // ⭐ VERY IMPORTANT

let user = {}; // demo storage

// REGISTER + QR GENERATE
app.post("/register", async(req, res) => {
    const { username } = req.body;

    const secret = otplib.authenticator.generateSecret();
    user = { username, secret };

    const otpauth = otplib.authenticator.keyuri(
        username,
        "2FA-College-Project",
        secret
    );

    const qrCode = await qrcode.toDataURL(otpauth);

    res.json({ qrCode });
});

// VERIFY OTP
app.post("/verify", (req, res) => {
    const { token } = req.body;

    const valid = otplib.authenticator.check(token, user.secret);

    if (valid) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.listen(3000, () =>
    console.log("Server running at http://localhost:3000")
);