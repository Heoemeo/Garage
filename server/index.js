// Node server

import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));


const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, path.join(__dirname, "uploads")),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Bilar som alltid finns på sidan
let cars = [
  {
    id: 1,
    make: "Toyota",
    model: "Supra MK4",
    year: 1998,
    pi: 745,
    topSpeed: 286,
    drivetrain: "RWD",
    image: "",
  },
  {
    id: 2,
    make: "Nissan",
    model: "Skyline GT-R R34",
    year: 1999,
    pi: 760,
    topSpeed: 295,
    drivetrain: "AWD",
    image: "",
  },
  {
    id: 3,
    make: "Lamborghini",
    model: "Huracán",
    year: 2014,
    pi: 831,
    topSpeed: 325,
    drivetrain: "AWD",
    image: "",
  },
];
let nextId = 4;


app.get("/api/cars", (_req, res) => {
  res.json(cars);
});


app.get("/api/cars/:id", (req, res) => {
  const car = cars.find((c) => c.id === Number(req.params.id));
  if (!car) return res.status(404).json({ error: "Bilen hittades inte" });
  res.json(car);
});


app.post("/api/cars", (req, res) => {
  const newCar = { id: nextId++, image: "", ...req.body };
  cars.push(newCar);
  res.status(201).json(newCar);
});

app.put("/api/cars/:id", (req, res) => {
  const index = cars.findIndex((c) => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Bilen hittades inte" });
  cars[index] = { ...cars[index], ...req.body, id: cars[index].id };
  res.json(cars[index]);
});


app.delete("/api/cars/:id", (req, res) => {
  cars = cars.filter((c) => c.id !== Number(req.params.id));
  res.status(204).end();
});


app.post("/api/upload", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Ingen fil uppladdad" });
  res.json({ url: `/uploads/${req.file.filename}` });
});

app.listen(PORT, () => {
  console.log(`Servern kör på http://localhost:${PORT}`);
});
