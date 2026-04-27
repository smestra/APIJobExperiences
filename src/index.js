import "dotenv/config";
import { mongoConnect } from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

const runServer = async () => {
    try {
    
        await mongoConnect();
        console.log(" Conexión a MongoDB establecida");
        app.listen(PORT, () => {
            console.log(` Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error(" Error al iniciar el servidor:", error);
        process.exit(1);
    }
};

runServer();
