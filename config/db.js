const mongoose = require("mongoose");




exports.connectDB = async () => {
    try {
        const db_url = process.env.MONGO_DB_URL;
        console.log(db_url);

        if (!db_url) {
            console.log("MONGO_DB_URL is not defined in environment variables");
            process.exit(1);
        }


        const host = await mongoose.connect(db_url, {
            dbName: "todo_learning_db",
        });

        console.log("Sucessfully connected to ", host.connection.host);
    } catch (err) {
        console.log("Error connecting to database: ", err);
        process.exit(1);
    }
}