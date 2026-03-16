export default class DirectorController {
  constructor(createDirector, getAllDirectores) {
    this.createDirector = createDirector;
    this.getAllDirectores = getAllDirectores;
  }

  async create(req, res) {
    try {
      const director = await this.createDirector.execute(req.body);
      res.status(201).json(director);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const directores = await this.getAllDirectores.execute();
      res.status(200).json(directores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
