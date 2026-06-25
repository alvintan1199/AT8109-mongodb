require('dotenv').config();
const express = require('express');
// Import from db.js
const { connectDB, getClasses, getCenters, getTags } = require('./db');
const { ConnectionPoolClosedEvent } = require('mongodb');

// ✅ ADD THIS TEST LINE
console.log("🔗 Successfully imported functions from db.js");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// // --------------------------
// // API Routes & CRUD Logic
// // --------------------------

// /**
//  * GET all classes with linked center & tag details
//  */
// app.get("/api/classes", async (req, res) => {
//   try {
//     const classes = getClasses();
//     const result = await classes.aggregate([
//       {
//         $lookup: {
//           from: "centers",
//           localField: "center_name",
//           foreignField: "name",
//           as: "center_details"
//         }
//       },
//       { $unwind: { path: "$center_details", preserveNullAndEmptyArrays: true } },
//       {
//         $lookup: {
//           from: "tags",
//           localField: "tag_ids",
//           foreignField: "tag_id",
//           as: "tag_details"
//         }
//       },
//       {
//         $project: {
//           class_id: 1,
//           subject: 1,
//           level: 1,
//           day: 1,
//           start_time: 1,
//           end_time: 1,
//           fees_per_month: 1,
//           center_name: "$center_details.name",
//           address: "$center_details.address",
//           district: "$center_details.district",
//           tags: "$tag_details.name"
//         }
//       }
//     ]).toArray();

//     res.json({ success: true, count: result.length, data: result });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// /**
//  * POST: Create new class
//  */
// app.post("/api/classes", async (req, res) => {
//   try {
//     const classes = getClasses();
//     const newClass = req.body;
//     const result = await classes.insertOne(newClass);
//     res.status(201).json({ success: true, insertedId: result.insertedId });
//   } catch (err) {
//     res.status(400).json({ success: false, error: err.message });
//   }
// });

// /**
//  * PUT: Update class by class_id
//  */
// app.put("/api/classes/:class_id", async (req, res) => {
//   try {
//     const classes = getClasses();
//     const result = await classes.updateOne(
//       { class_id: req.params.class_id },
//       { $set: req.body }
//     );
//     res.json({ success: true, modifiedCount: result.modifiedCount });
//   } catch (err) {
//     res.status(400).json({ success: false, error: err.message });
//   }
// });

// /**
//  * DELETE: Remove class by class_id
//  */
// app.delete("/api/classes/:class_id", async (req, res) => {
//   try {
//     const classes = getClasses();
//     const result = await classes.deleteOne({ class_id: req.params.class_id });
//     res.json({ success: true, deletedCount: result.deletedCount });
//   } catch (err) {
//     res.status(400).json({ success: false, error: err.message });
//   }
// });

async function main() {
  try {
    const db = await connect(mongoUri, dbname);
    console.log('Connected to MongoDB');
    // Add your route code here
	  app.get("/", function(req, res) {
     
    })

    // --------------------------
    // API Routes & CRUD Logic
    // --------------------------

    /**
     * GET all classes with linked center & tag details
     */
    app.get("/api/classes", async (req, res) => {
    try {
        const classes = getClasses();
        const result = await classes.aggregate([
        {
            $lookup: {
            from: "centers",
            localField: "center_name",
            foreignField: "name",
            as: "center_details"
            }
        },
        { $unwind: { path: "$center_details", preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
            from: "tags",
            localField: "tag_ids",
            foreignField: "tag_id",
            as: "tag_details"
            }
        },
        {
            $project: {
            class_id: 1,
            subject: 1,
            level: 1,
            day: 1,
            start_time: 1,
            end_time: 1,
            fees_per_month: 1,
            center_name: "$center_details.name",
            address: "$center_details.address",
            district: "$center_details.district",
            tags: "$tag_details.name"
            }
        }
        ]).toArray();

        res.json({ success: true, count: result.length, data: result });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
    });

    /**
     * POST: Create new class
     */
    app.post("/api/classes", async (req, res) => {
    try {
        const classes = getClasses();
        const newClass = req.body;
        const result = await classes.insertOne(newClass);
        res.status(201).json({ success: true, insertedId: result.insertedId });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
    });

    /**
     * PUT: Update class by class_id
     */
    app.put("/api/classes/:class_id", async (req, res) => {
    try {
        const classes = getClasses();
        const result = await classes.updateOne(
        { class_id: req.params.class_id },
        { $set: req.body }
        );
        res.json({ success: true, modifiedCount: result.modifiedCount });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
    });

    /**
     * DELETE: Remove class by class_id
     */
    app.delete("/api/classes/:class_id", async (req, res) => {
    try {
        const classes = getClasses();
        const result = await classes.deleteOne({ class_id: req.params.class_id });
        res.json({ success: true, deletedCount: result.deletedCount });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
    });
  } catch (error) {
    console.error('Error connecting to MongoDB', error);
  }
}
main();

app.listen(3000, function(){
    console.log("Servver has started")
})