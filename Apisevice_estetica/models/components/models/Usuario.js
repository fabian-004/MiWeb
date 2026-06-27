module.exports = (sequeulize, DataTyoe)=> {
    const Usuario = sequeulize.define ('Usuario',{
        id:{
            type:DataType.INTEGER,
            primarykey:true,
            autoIncrement:true
        },
        email:{
            type:DataTypes.SPRING,
            inique: true,
            allowNull: false
        }
    })
}