import { DataTypes,Model } from "sequelize";
import sequelize from "../../config/db.js";

class Notification extends Model{}

Notification.init({
    id:{
        type:DataTypes.UUID,
        defaultValue:DataTypes.UUIDV4,
        allowNull:false,
        primaryKey:true
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    },
    message:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    userId:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:'users',
            key:'id'
        }
    },
    isRead:{
        type:DataTypes.BOOLEAN,
        defaultValue:false,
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
    modelName:'Notification',
    tableName:'notifications',
    timestamps:true

})

export default Notification