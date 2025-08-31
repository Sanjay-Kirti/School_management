import mysql from 'mysql2/promise';

// Create connection pool for better performance
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: false,
});


export async function executeQuery(query, params = []) {
  try {
    const [results] = await pool.execute(query, params);
    return { success: true, data: results };
  } catch (error) {
    console.error('Database query error:', error.message);
    return { success: false, error: error.message };
  }
}

export async function getAllSchools() {
  const query = 'SELECT * FROM schools ORDER BY id DESC';
  return await executeQuery(query);
}

export async function addSchool(schoolData) {
  const { name, address, city, state, contact, email_id, image } = schoolData;
  const query = `
    INSERT INTO schools (name, address, city, state, contact, email_id, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [name, address, city, state, contact, email_id, image];
  return await executeQuery(query, params);
}

export async function getSchoolById(id) {
  const query = 'SELECT * FROM schools WHERE id = ?';
  return await executeQuery(query, [id]);
}

export async function closeConnection() {
  try {
    await pool.end();
    console.log('Database connection pool closed');
  } catch (error) {
    console.error('Error closing database connection:', error.message);
  }
}

export default pool;
