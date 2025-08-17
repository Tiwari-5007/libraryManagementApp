// First Install the mysql2 library that will help to connect to the Mysql Server using below command.
// npm i mysql2

import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "yashTest",
    port: 3306,

    waitForConnections  : true,
    connectionLimit     : 10,
    queueLimit          : 0
});

const connectDb = async () => {
    try {
        let conn = await pool.getConnection();
        await conn.ping(); // Test if DB is responsive
        conn.release();
        console.log(`Database connected Successfully.`);
        return true;
    } catch (error) {
        console.log("DB connection Error:", error);
        return false;
    }
}

// Initiate the Database Connection.
let connection = await connectDb();
if(!connection){
    process.exit(1);
}

// // Query to get all the Users from the Database.
// let [result] = await pool.query(`SELECT * FROM ??`,['users']);
// console.log(`Result Returned: `);
// console.log(result);

// Query to get only the admin user based ion the username.
let [result1] = await pool.query(`SELECT * FROM ?? WHERE username = ?`, ['users','adminrw']);
console.log(`Result Returned======: `);
console.log(result1)
