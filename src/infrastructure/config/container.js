import MongoDBPeliculaRepository from "../repositories/MongoDBPeliculaRepository.js";
import CreatePeliculas from "../../application/usecases/CreatePeliculas.js";
import GetAllPeliculas from "../../application/usecases/GetAllPeliculas.js";
import PeliculaController from "../controller/PeliculaController.js";

const peliculaRepository = new MongoDBPeliculaRepository();
const createPeliculas = new CreatePeliculas(peliculaRepository);
const getAllPeliculas = new GetAllPeliculas(peliculaRepository);
const peliculaController = new PeliculaController(createPeliculas, getAllPeliculas);

export { peliculaController };
