'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Berita extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here jika ada relasi
    }
  }
  Berita.init({
    judul: DataTypes.STRING,
    isi: DataTypes.TEXT,
    gambar: DataTypes.STRING,
    kategori: DataTypes.STRING,
    jurusan: DataTypes.STRING,
    tanggal: DataTypes.DATE,
    penulis: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Berita',
    tableName: 'Berita'
  });
  return Berita;
};