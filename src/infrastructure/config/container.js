import MongoDBPeliculaRepository from "../repositories/MongoDBPeliculaRepository.js";
import CreatePeliculas from "../../application/usecases/CreatePeliculas.js";
import GetAllPeliculas from "../../application/usecases/GetAllPeliculas.js";
import PeliculaController from "../controller/PeliculaController.js";

import MongoDBDirectorRepository from "../repositories/MongoDBDirectorRepository.js";
import CreateDirector from "../../application/usecases/CreateDirector.js";
import GetAllDirectores from "../../application/usecases/GetAllDirectores.js";
import DirectorController from "../controller/DirectorController.js";

const peliculaRepository = new MongoDBPeliculaRepository();
const createPeliculas = new CreatePeliculas(peliculaRepository);
const getAllPeliculas = new GetAllPeliculas(peliculaRepository);
const peliculaController = new PeliculaController(createPeliculas, getAllPeliculas);

const directorRepository = new MongoDBDirectorRepository();
const createDirector = new CreateDirector(directorRepository);
const getAllDirectores = new GetAllDirectores(directorRepository);
const directorController = new DirectorController(createDirector, getAllDirectores);

export { peliculaController, directorController };
