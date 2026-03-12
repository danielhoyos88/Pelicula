export default class PeliculaController {
  constructor(createPeliculas, getAllPeliculas) {
    this.createPeliculas = createPeliculas;
    this.getAllPeliculas = getAllPeliculas;
  }

  async create(req, res) {
    try {
      const pelicula = await this.createPeliculas.execute(req.body);
      res.status(201).json(pelicula);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const peliculas = await this.getAllPeliculas.execute();
      res.status(200).json(peliculas);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
