import express from "express";

import { getAllMovies, getSingleMovie, createMovie, updateMovie, deleteMovie } from "../controllers/movieController.js";

const router = express.Router();

//GET | localhost:3868/api/v1/movies
router.get('/', getAllMovies);

//GET | localhost:3868/api/v1/movies/1234
router.get('/:id', getSingleMovie);

//POST | localhost:3868/api/v1/movies
router.post('/', createMovie);

//PUT | localhost:3868/api/v1/movies/1234
router.put('/:id', updateMovie);

//DELETE | localhost:3868/api/v1/movies/1234
router.delete('/:id', deleteMovie);

export default router;