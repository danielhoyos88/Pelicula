const PeliculaRepository = require('../../domain/repositories/PeliculaRepository');

class PeliculaRepositoryImpl extends PeliculaRepository {
  constructor() {
    super();
    this.peliculas = [];
  }

  async obtenerTodas() {
    return this.peliculas;
  }

  async obtenerPorId(id) {
    return this.peliculas.find(p => p.id === id);
  }

  async crear(pelicula) {
    this.peliculas.push(pelicula);
    return pelicula;
  }

  async actualizar(id, pelicula) {
    const index = this.peliculas.findIndex(p => p.id === id);
    if (index !== -1) {
      this.peliculas[index] = { ...this.peliculas[index], ...pelicula };
      return this.peliculas[index];
    }
    return null;
  }

  async eliminar(id) {
    const index = this.peliculas.findIndex(p => p.id === id);
    if (index !== -1) {
      return this.peliculas.splice(index, 1)[0];
    }
    return null;
  }
}

module.exports = PeliculaRepositoryImpl;
