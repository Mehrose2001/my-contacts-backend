const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connect = await mongoose.connect("mongodb+srv://admin:admin@mehrosecluster.ar0c9es.mongodb.net/contacts-backend?retryWrites=true&w=majority&appName=mehroseCluster");
        console.log("Datebase connected: ",
            connect.connection.host,
            connect.connection.name

        )
    } catch (err) {
        console.log(err)
        process.exit(1)
    }
}

module.exports = connectDB;