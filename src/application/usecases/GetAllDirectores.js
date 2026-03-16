export default class GetAllDirectores {
  constructor(directorRepository) {
    this.directorRepository = directorRepository;
  }

  async execute() {
    return await this.directorRepository.findAll();
  }
}
