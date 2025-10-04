// //IMPORT REQUIRED TOOLS
// //const express = require("express");
// const cors = require("cors");
// const productsRouter = require("./routes/products/Products");
// //const pool = require("./utils/db");
// const dotenv = require("dotenv");


// //Config dotenv
// dotenv.config();
// //console.log(express);
// //CREATE EXPRESS OBJECT
// //const app = express();


// //middleware
// app.use(cors({origin:"http://localhost:5173"}));
// // app.use(express.json());
// app.use('/products',productsRouter)


// const PORT = process.env.PORT || 8000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

 

//IMPORT REQUIRED TOOLS
const express = require("express"); // ✅ FIX: Uncommented to import Express
const cors = require("cors");
const productsRouter = require("./routes/products/Products");
const pool = require("./utils/db"); // ✅ FIX: Uncommented to import database pool
const dotenv = require("dotenv");

//Config dotenv
dotenv.config();

//CREATE EXPRESS OBJECT
const app = express(); // ✅ FIX: Uncommented to create the Express app

// --- Middleware ---
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json()); // ✅ FIX: Uncommented to parse JSON request bodies

// --- Routes ---
// It's best practice to pass the database pool to your routes
app.use('/products', productsRouter(pool));

// 💡 BEST PRACTICE: Add a root route for health checks
app.get('/', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is running' });
});

// 💡 BEST PRACTICE: Add a global error handler at the end
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'An unexpected error occurred!' });
});

const PORT = process.env.PORT || 8000;

// 💡 BEST PRACTICE: Start the server only after a successful DB connection
const startServer = async () => {
    try {
        // Test the connection
        await pool.query('SELECT NOW()');
        console.log('Database connected successfully! 🐘');

        // If connection is successful, start the server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('🔴 Failed to connect to the database:', error);
        process.exit(1); // Exit if the database connection fails
    }
};

startServer();