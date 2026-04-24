const mongoose = require('mongoose');
const {Schema} = mongoose;

const EmpleadoSchema = new Schema({
    nombres: {type:String, require:true},
    apellidos: {type:String, require:true},
    correo: {type:String, require:true},
    cargo: {type:String, require:true},
    salario: {type:Number, require:true},
});

module.exports = mongoose.model('empleados', EmpleadoSchema);
