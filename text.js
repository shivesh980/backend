const mongoose = require("mongoose");
const express = require("express");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://sol:sol@solcluster.mlf3s1h.mongodb.net/?appName=solcluster")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
    email: String,
    key: String
});

const User = mongoose.model("User", UserSchema);

app.post("/saveUser", async (req, res) => {
    try {
        const { email, key } = req.body;

        const newUser = new User({ email, key });
        await newUser.save();

        res.send("User saved successfully ✅");
    } catch (err) {
        res.status(500).send("Error saving user ❌");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");

});
