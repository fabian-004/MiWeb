const { sequelize, DataTypes} = require('../dbconfig/db?');

const Articulo = require('./Articulo')(sequelize,DataTypes);
module.exports = {
    sequelize,
    Articulo
};