import { getAllObjects, addObject, getObjectById, deleteObjectById, updateObjectById } from "../data/movieDatabase.js";

const getAllMovies = async (req, res) => {
    try {
        const movies = await getAllObjects();
        res.status(200).json({ success: true, data: movies });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const getSingleMovie = async (req, res) => {
    try {
        const movie = await getObjectById(req.params.id);
        res.status(200).json({ success: true, data: movie });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const createMovie = async (req, res) => {
    try {
        const { title, description, releaseDate, runTime, url } = req.body;

        const newMovie = await addObject({ title, description, releaseDate, runTime, url });

        res.status(201).json({ success: true, data: newMovie });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, releaseDate, runTime, url } = req.body;

        const updatedMovie = await updateObjectById(id, { title, description, releaseDate, runTime, url });

        res.status(200).json({ success: true, data: updatedMovie });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await deleteObjectById(id);

        res.status(200).json({ success: true, data: "Movie deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

export {
    getAllMovies,
    getSingleMovie,
    createMovie,
    updateMovie,
    deleteMovie
};