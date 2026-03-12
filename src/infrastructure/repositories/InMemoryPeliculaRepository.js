import PeliculaRepository from "../../domain/repositories/PeliculaRepository.js";

export default class InMemoryPeliculaRepository extends PeliculaRepository {
  constructor() {
    super();
    this.peliculas = [];
  }

  async save(pelicula) {
    this.peliculas.push(pelicula);
    return pelicula;
  }

  async findAll() {
    return this.peliculas;
  }
}
