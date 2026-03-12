import PeliculaRepository from "../../domain/repositories/PeliculaRepository.js";

export default class CreatePeliculas {
  constructor(peliculaRepository) {
    this.peliculaRepository = peliculaRepository;
  }

  async execute(pelicula) {
    return await this.peliculaRepository.save(pelicula);
  }
}
