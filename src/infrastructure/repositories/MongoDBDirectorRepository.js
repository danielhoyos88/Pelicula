import DirectorRepository from "../../domain/repositories/DirectorRepository.js";
import DirectorModel from "../database/models/DirectorModel.js";
import Director from "../../domain/entities/Director.js";

export default class MongoDBDirectorRepository extends DirectorRepository {
  async save(directorData) {
    const doc = new DirectorModel(directorData);
    const saved = await doc.save();
    return new Director(saved._id.toString(), saved.nombre, saved.nacionalidad);
  }

  async findAll() {
    const directores = await DirectorModel.find();
    return directores.map(d => new Director(d._id.toString(), d.nombre, d.nacionalidad));
  }
}
