const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
    email: String,
    key: String
});

const User = mongoose.model("User", UserSchema);

app.post("/saveUser", async (req, res) => {

    try {

        const { email, key } = req.body;

        const user = new User({
            email,
            key
        });

        await user.save();

        res.send("User saved successfully");

    } catch (error) {

        res.status(500).send(error);

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});