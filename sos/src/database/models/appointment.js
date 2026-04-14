import { DataTypes,Model } from "sequelize";
import sequelize from "../../config/db.js";

class Appointment extends Model{}

Appointment.init({
    id:{
        type:DataTypes.UUID,
        defaultValue:DataTypes.UUIDV4,
        allowNull:false,
        primaryKey:true
    },
    patientId:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:'users',
            key:'id'
        }
    },
    doctorId:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:'users',
            key:'id'
        }
    },
    date:{
        type:DataTypes.DATEONLY,
        allowNull:false
    },
    time:{
        type:DataTypes.TIME,
        allowNull:false
    },
    status:{
        type:DataTypes.ENUM('scheduled', 'completed', 'cancelled'),
        defaultValue:'scheduled',
        allowNull:false
    },
    notes:{
        type:DataTypes.TEXT,
        allowNull:true
    },
    cancellationReason:{
        type:DataTypes.TEXT,
        allowNull:true
    },
    createdAt:{
        type:DataTypes.DATE,
        allowNull:false
    },
    updatedAt:{
        type:DataTypes.DATE,
        allowNull:false
    }

},{
    sequelize,
    modelName:'Appointment',
    tableName:'appointments',
    timestamps:true

})

export default Appointment