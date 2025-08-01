const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected Successfully");
        
        // Add these debug lines:
        console.log("Connected to database:", mongoose.connection.name);
        console.log("Connection host:", mongoose.connection.host);
        console.log("Full connection string:", process.env.MONGODB_URI);
        
        // List collections after connection
        mongoose.connection.on('open', async () => {
            try {
                const collections = await mongoose.connection.db.listCollections().toArray();
                console.log("Available collections:", collections.map(c => c.name));
            } catch (error) {
                console.log("Error listing collections:", error.message);
            }
        });
        
    } catch(err) {
        console.error("Connection error:", err.message);
        process.exit(1);
    }
};

module.exports = connectDb;     