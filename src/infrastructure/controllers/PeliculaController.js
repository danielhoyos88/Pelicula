class PeliculaController {
  constructor(crearPeliculaUseCase) {
    this.crearPeliculaUseCase = crearPeliculaUseCase;
  }

  async crear(req, res) {
    try {
      const pelicula = await this.crearPeliculaUseCase.ejecutar(req.body);
      res.status(201).json(pelicula);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = PeliculaController;
