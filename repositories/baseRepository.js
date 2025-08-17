import pool from '../config/dbConfig.js';

export const create = async (table, data) => {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map(() => '?').join(', ');
    console.log(placeholders);
    console.log(keys);
    console.log(values);

    const [result] = await pool.query(
        `INSERT INTO ${table} (${keys.join(", ")}) VALUES (${placeholders})`, values
    );

    return result.insertId;
}

export const findByFilter = async (table, filter) => {
    const entries = Object.entries(filter);

    // If no filter is provided, return all rows...................
    if (entries.length === 0) {
        const [rows] = await pool.query(`SELECT * FROM ??`, [table]);
        return rows;
    }

    // Build conditions and values
    const conditions = entries.map(([key]) => `${key} = ?`).join(" AND ");
    const values = entries.map(([, value]) => value);

    // Execute the query safely
    const [rows] = await pool.query(
        `SELECT * FROM ?? WHERE ${conditions}`,
        [table, ...values]
    );

    return rows;
}

export const update = async (table, id, data) => {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setString = keys.map((key) => `${key} = ?`).join(', ');

    const [result] = await pool.query(
        `UPDATE ${table} SET ${setString} WHERE id = ?`,
        [...values, id]
    );

    return result.affectedRows > 0;
};

export const remove = async (table, id) => {
    const [result] = await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
};