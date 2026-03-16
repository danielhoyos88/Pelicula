export default class CreateDirector {
  constructor(directorRepository) {
    this.directorRepository = directorRepository;
  }

  async execute(director) {
    return await this.directorRepository.save(director);
  }
}
