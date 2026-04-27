import { Router } from "express";
import { Experience } from "../schemas/experiences.schema.js";

const router = Router();

router.post("/experiences", async (request, response) => {
  try {
    const newExperience = new Experience(request.body);
    const savedExperience = await newExperience.save();
    response.status(201).json(savedExperience);
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

router.get("/experiences", async (req, res) => {
  try {
    const {student} = req.query;
    const filter = student? {studentCode: Number(student)}:{};
    const experiences = await Experience.find(filter);
    res.status(200).json(experiences);
  } catch (error) {
    res.status(500).json({error: error.message});
  }
});

// router.get("/experiences", async (request, response) => {
//   try {
//     const experiences = await Experience.find();
//     response.status(200).json(experiences);
//   } catch (error) {
//     response.status(500).json({ error: error.message });
//   }
// });

// router.get('/', async (req, res) => {
//   try {
//     const { student } = req.query; 

//     let query = {};
//     if (student) {
//       query.student = student
//     }
//     const experiences = await Experience.find(query);
//     res.json(experiences);
//   } catch (error) {
//     res.status(500).json({ message: error.message});
//   }
// });

// router.get("/experiences/:id", async (request, response) => {
//   try {
//     const { id } = request.params;
//     const experiences = await Experience.findById(id);
//     if (!experiences) {
//       return response
//         .status(404)
//         .json({ error: `No se encontraron experiencias con el nombre ${id}` });
//     }
//     response.status(200).json(experiences);
//   } catch (error) {
//     response.status(500).json({ error: error.message });
//   }
// });

router.put("/experiences/:id", async (request, response) => {
  try {
    const { id } = request.params;
    const updatedExperience = await Experience.findByIdAndUpdate(
      id,
      request.body,
      { new: true },
    );
    response.status(200).json(updatedExperience);
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

router.delete("/experiences/:id", async (request, response) => {
  try {
    const { id } = request.params;
    await Experience.findByIdAndDelete(id);
    response.status(204).send();
  } catch (error) {
    response.status(500).json({ error: error.message });
  }
});

export default router;
