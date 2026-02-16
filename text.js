const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors"); // Added for frontend compatibility

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allows your API to be called from other domains

// Database Connection
// Tip: In a real project, put this string in an environment variable (process.env.MONGO_URI)
const mongoURI = "mongodb+srv://sol:sol@solcluster.mlf3s1h.mongodb.net/?appName=solcluster";

mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.error("MongoDB Connection Error ❌:", err));

// Schema and Model
const UserSchema = new mongoose.Schema({
    email: { type: String, required: true },
    key: { type: String, required: true }
});

const User = mongoose.model("User", UserSchema);

// Routes
// This matches: https://backend-2jda.onrender.com/saveUser
app.post("/saveUser", async (req, res) => {
    try {
        const { email, key } = req.body;

        if (!email || !key) {
            return res.status(400).send("Missing email or key ❌");
        }

        const newUser = new User({ email, key });
        await newUser.save();

        res.status(201).send("User saved successfully ✅");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving user ❌");
    }
});

// Dynamic Port for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});
