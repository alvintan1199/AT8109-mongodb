require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || mongodb+srv://root:rotiprata123@cluster0.tjtga.mongodb.net/

let db;
let classesCol;
let centersCol;
let tagsCol;

console.log("📂 db.js loaded");

async function connectDB() {
  try {
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    console.log("✅ Connected to MongoDB");

    db = client.db();
    classesCol = db.collection("classes");
    centersCol = db.collection("centers");
    tagsCol = db.collection("tags");

  } catch (err) {
    console.error("❌ DB Connection failed:", err.message);
    process.exit(1);
  }
}

function getClasses() { return classesCol; }
function getCenters() { return centersCol; }
function getTags() { return tagsCol; }

module.exports = { connectDB, getClasses, getCenters, getTags };