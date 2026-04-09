import { DataTypes,Model } from "sequelize";
import sequelize from "../../config/db.js";

class DoctorAvailability extends Model{}

DoctorAvailability.init({
    id:{
        type:DataTypes.UUID,
        defaultValue:DataTypes.UUIDV4,
        allowNull:false,
        primaryKey:true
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
    startTime:{
        type:DataTypes.TIME,
        allowNull:false
    },
    endTime:{
        type:DataTypes.TIME,
        allowNull:false
    },
    isAvailable:{
        type:DataTypes.BOOLEAN,
        defaultValue:true,
        allowNull:false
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
    modelName:'DoctorAvailability',
    tableName:'doctor_availabilities',
    timestamps:true

})

export default DoctorAvailability