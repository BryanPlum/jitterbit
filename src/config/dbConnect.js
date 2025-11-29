import mongoose from "mongoose";

//cb connection config, with connection string set as env variable
async function dbConnect (){
    mongoose.connect(process.env.DB_CONNECTION_STRING);
    return mongoose.connection;
};

export default dbConnect;




