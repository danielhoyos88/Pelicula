import PeliculaRepository from "../../domain/repositories/PeliculaRepository.js";
import PeliculaModel from "../database/models/PeliculaModel.js";
import Pelicula from "../../domain/entities/Pelicula.js";

export default class MongoDBPeliculaRepository extends PeliculaRepository {
  async save(peliculaData) {
    const peliculaDoc = new PeliculaModel(peliculaData);
    const saved = await peliculaDoc.save();
    return new Pelicula(
      saved._id.toString(),
      saved.titulo,
      saved.director,
      saved.anio,
      saved.genero
    );
  }

  async findAll() {
    const peliculas = await PeliculaModel.find();
    return peliculas.map(p => new Pelicula(
      p._id.toString(),
      p.titulo,
      p.director,
      p.anio,
      p.genero
    ));
  }

  async findById(id) {
    const pelicula = await PeliculaModel.findById(id);
    if (!pelicula) return null;
    return new Pelicula(
      pelicula._id.toString(),
      pelicula.titulo,
      pelicula.director,
      pelicula.anio,
      pelicula.genero
    );
  }

  async update(id, peliculaData) {
    const updated = await PeliculaModel.findByIdAndUpdate(id, peliculaData, { new: true });
    if (!updated) return null;
    return new Pelicula(
      updated._id.toString(),
      updated.titulo,
      updated.director,
      updated.anio,
      updated.genero
    );
  }

  async delete(id) {
    const deleted = await PeliculaModel.findByIdAndDelete(id);
    if (!deleted) return null;
    return new Pelicula(
      deleted._id.toString(),
      deleted.titulo,
      deleted.director,
      deleted.anio,
      deleted.genero
    );
  }
}
