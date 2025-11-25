import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import movieRoutes from "./v1/routes/movieRoutes.js";

const PORT = 3868;

const app = express();

//Middlewares
app.use(bodyParser.json());
app.use(cors({
    origin: "*"
}));

//For example use only for serving API ui usage.
    import path from "path";
    import { fileURLToPath } from "url";

    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    app.get("/ui", (req, res) => {
        res.sendFile(path.join(__dirname, "movie_api_ui.html"));
    });


//setup Routes | localhost:3868/api/v1/movies
app.use('/api/v1/movies', movieRoutes);

app.listen(PORT, () => {
    console.log(`This HTTP app is running on port: ${PORT}`);
});