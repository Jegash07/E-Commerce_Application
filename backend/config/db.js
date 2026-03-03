// SQLite Adapter
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');
const fs = require('fs');

let dbInstance = null;

const getDb = async () => {
  if (!dbInstance) {
    let dbPath = path.join(__dirname, '../../ecommerce_final.sqlite');

    if (process.env.VERCEL) {
      dbPath = path.join('/tmp', 'ecommerce_final.sqlite');

      const possiblePaths = [
        path.join(__dirname, '../../ecommerce_final.sqlite'),
        path.join(process.cwd(), 'ecommerce_final.sqlite'),
        path.join(process.cwd(), 'backend/ecommerce_final.sqlite')
      ];

      try {
        if (!fs.existsSync(dbPath)) {
          console.log("DB not in /tmp. Searching possible paths...");
          for (let sp of possiblePaths) {
            if (fs.existsSync(sp)) {
              console.log("Found DB at", sp, "Copying to /tmp...");
              fs.copyFileSync(sp, dbPath);
              break;
            }
          }
        }
      } catch (e) {
        console.error('Error copying db to /tmp:', e);
      }
    }

    dbInstance = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });
  }
  return dbInstance;
}

const pool = {
  query: async (sql, params = []) => {
    const db = await getDb();
    const queryStr = sql.trim().toUpperCase();
    const isSelect = queryStr.startsWith('SELECT') || queryStr.startsWith('PRAGMA');

    if (isSelect) {
      const rows = await db.all(sql, params);
      return [rows, []];
    } else {
      const result = await db.run(sql, params);
      return [{ insertId: result.lastID, affectedRows: result.changes }, []];
    }
  },
  getConnection: async () => {
    return {
      query: pool.query,
      release: () => { }
    };
  }
};

module.exports = pool;
