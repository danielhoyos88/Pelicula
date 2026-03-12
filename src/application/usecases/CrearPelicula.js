class CrearPelicula {
  constructor(peliculaRepository) {
    this.peliculaRepository = peliculaRepository;
  }

  async ejecutar(peliculaData) {
    return await this.peliculaRepository.crear(peliculaData);
  }
}

module.exports = CrearPelicula;
