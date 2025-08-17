import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// createPool => This function is Used for creating the Connection Pool.
const pool = mysql.createPool({
    host     : process.env.DB_HOST,
    user     : process.env.DB_USER, 
    password : process.env.DB_PASS,
    database : process.env.DB_NAME,
    port     : process.env.DB_PORT,

    waitForConnections  : true,
    connectionLimit     : 10,
    queueLimit          : 0
});


/**
 * Connect to MySQL with retry mechanism
*/
export const connectDB = async (retries = 2, delay = 2000) => {
    let attempt = 0;
    while (attempt <= retries){
        try{
            const conn = await pool.getConnection();
            await conn.ping(); // Test if DB is responsive
            conn.release();
            console.log(`Database connected Successfully on attempt ${attempt + 1}`);
            return true;
        } catch (err){
            console.error(`DB connection failed (Attempt ${attempt + 1}) : ${err.message}`);
            attempt++;
            if(attempt > retries){
                console.error('All connection attempts failed. Exiting.....');
                process.exit(1);
            }
            console.log(`Retrying in ${delay / 1000} sec..`);
            await new Promise((res) => setTimeout(res, delay));
        }
    }
}

export const initialSetup = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) NOT NULL,
            password VARCHAR(256) NOT NULL,
            email VARCHAR(50) NOT NULL UNIQUE,
            mobile VARCHAR(20) NOT NULL
        );    
    `);

    await pool.query(`INSERT IGNORE INTO users (username, password, email, mobile) VALUES ('adminrw', 'rwpass', 'admin@mail.com', '1234567890')`);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS books (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(50) NOT_NULL,
            author VARCHAR(50) NOT_NULL,
            description VARCHAR(255) NOT_NULL,
            thumbnail VARCHAR(50) NOT_NULL,
            quantity int NOT_NULL,
            type VARCHAR(50) NOT_NULL
        );
    `);
}

export default pool;