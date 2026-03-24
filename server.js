const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const db = require("./db")

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

app.get("/", (req, res) => {
    res.send("Server running");
});

app.post("/addSchool", (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    if (!name, !address, latitude == undefined, longitude == undefined) {
        return res.
            status(400).
            json({
                message: "All fields are required"
            });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
        return res.
            status(400).
            json({
                message: "Latitude and Longitude must be numbers"
            });
    }

    const query = `
    INSERT INTO schools (name, address, latitude, longitude)
    VALUES (?, ?, ?, ?)
  `;

    db.query(query, [name, address, latitude, longitude], (err, result) => {
        if (err) {
            return res.
                status(500).
                json({
                    message: "Database error", error: err
                });
        }

        res.
            status(201).
            json({
                message: "School added successfully"
            });
    });

})

app.get("/listSchools", (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Latitude and Longitude are required" });
  }

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ message: "Invalid coordinates" });
  }

  const query = "SELECT * FROM schools";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    const schoolsWithDistance = results.map((school) => {
      const distance = getDistance(
        userLat,
        userLon,
        school.latitude,
        school.longitude
      );

      return { ...school, distance };
    });

    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    res.json(schoolsWithDistance);
  });
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on part ${PORT}`);
})

