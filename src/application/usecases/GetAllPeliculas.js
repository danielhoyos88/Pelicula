export default class GetAllPeliculas {
  constructor(peliculaRepository) {
    this.peliculaRepository = peliculaRepository;
  }

  async execute() {
    return await this.peliculaRepository.findAll();
  }
}
