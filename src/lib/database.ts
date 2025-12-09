import Database from 'better-sqlite3';
import path from 'path';

// Database paths
const DB_A_PATH = path.join(process.cwd(), 'databases', 'DB-A.db');
const DB_B_PATH = path.join(process.cwd(), 'databases', 'DB-B.db');

// Car interface
export interface Car {
  id?: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
  description: string;
  source?: string; // To identify which DB the car came from
}

// Extended car with source info
export interface CarWithSource extends Car {
  source: 'DB-A' | 'DB-B';
}

// Get database connection
export function getDatabaseByPath(dbPath: string): Database.Database {
  const db = new Database(dbPath);
  
  // Create table if not exists
  db.exec(`
    CREATE TABLE IF NOT EXISTS TBCarsWeb (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      carname TEXT NOT NULL,
      carbrand TEXT NOT NULL,
      carmodel TEXT NOT NULL,
      carprice TEXT NOT NULL,
      description TEXT NOT NULL
    )
  `);
  
  return db;
}

// Get DB-A connection
export function getDbA(): Database.Database {
  return getDatabaseByPath(DB_A_PATH);
}

// Get DB-B connection
export function getDbB(): Database.Database {
  return getDatabaseByPath(DB_B_PATH);
}

/**
 * MS1: Only DB-A
 * MS2: DB-A + DB-B (primary: DB-A)
 * MS3: DB-B + DB-A (primary: DB-B)
 */

// Get all cars based on microservice rules
export function getAllCars(ms: 'MS1' | 'MS2' | 'MS3'): CarWithSource[] {
  const cars: CarWithSource[] = [];
  
  if (ms === 'MS1') {
    // MS1 -> Only DB-A
    const dbA = getDbA();
    const stmt = dbA.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
    const rows = stmt.all() as Car[];
    cars.push(...rows.map(car => ({ ...car, source: 'DB-A' as const })));
    dbA.close();
  } 
  else if (ms === 'MS2') {
    // MS2 -> DB-A + DB-B
    const dbA = getDbA();
    const stmtA = dbA.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
    const rowsA = stmtA.all() as Car[];
    cars.push(...rowsA.map(car => ({ ...car, source: 'DB-A' as const })));
    dbA.close();
    
    const dbB = getDbB();
    const stmtB = dbB.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
    const rowsB = stmtB.all() as Car[];
    cars.push(...rowsB.map(car => ({ ...car, source: 'DB-B' as const })));
    dbB.close();
  }
  else if (ms === 'MS3') {
    // MS3 -> DB-B + DB-A
    const dbB = getDbB();
    const stmtB = dbB.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
    const rowsB = stmtB.all() as Car[];
    cars.push(...rowsB.map(car => ({ ...car, source: 'DB-B' as const })));
    dbB.close();
    
    const dbA = getDbA();
    const stmtA = dbA.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
    const rowsA = stmtA.all() as Car[];
    cars.push(...rowsA.map(car => ({ ...car, source: 'DB-A' as const })));
    dbA.close();
  }
  
  return cars;
}

// Get cars from specific database
export function getCarsFromDb(dbName: 'DB-A' | 'DB-B'): CarWithSource[] {
  const db = dbName === 'DB-A' ? getDbA() : getDbB();
  const stmt = db.prepare('SELECT * FROM TBCarsWeb ORDER BY id DESC');
  const rows = stmt.all() as Car[];
  db.close();
  return rows.map(car => ({ ...car, source: dbName }));
}

// Get car by ID from specific database
export function getCarById(dbName: 'DB-A' | 'DB-B', id: number): CarWithSource | undefined {
  const db = dbName === 'DB-A' ? getDbA() : getDbB();
  const stmt = db.prepare('SELECT * FROM TBCarsWeb WHERE id = ?');
  const car = stmt.get(id) as Car | undefined;
  db.close();
  return car ? { ...car, source: dbName } : undefined;
}

// Create new car in specific database
export function createCar(dbName: 'DB-A' | 'DB-B', car: Omit<Car, 'id' | 'source'>): CarWithSource {
  const db = dbName === 'DB-A' ? getDbA() : getDbB();
  const stmt = db.prepare(`
    INSERT INTO TBCarsWeb (carname, carbrand, carmodel, carprice, description)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(car.carname, car.carbrand, car.carmodel, car.carprice, car.description);
  const newCar: CarWithSource = { ...car, id: result.lastInsertRowid as number, source: dbName };
  db.close();
  return newCar;
}

// Create car based on MS rules (to primary database)
export function createCarByMs(ms: 'MS1' | 'MS2' | 'MS3', car: Omit<Car, 'id' | 'source'>, targetDb?: 'DB-A' | 'DB-B'): CarWithSource {
  let dbName: 'DB-A' | 'DB-B';
  
  if (targetDb) {
    // If target DB is specified, use it (for MS2 and MS3 which can write to both)
    dbName = targetDb;
  } else {
    // Default primary database for each MS
    if (ms === 'MS1') dbName = 'DB-A';
    else if (ms === 'MS2') dbName = 'DB-A'; // MS2 primary is DB-A
    else dbName = 'DB-B'; // MS3 primary is DB-B
  }
  
  return createCar(dbName, car);
}

// Update car in specific database
export function updateCar(dbName: 'DB-A' | 'DB-B', id: number, car: Omit<Car, 'id' | 'source'>): boolean {
  const db = dbName === 'DB-A' ? getDbA() : getDbB();
  const stmt = db.prepare(`
    UPDATE TBCarsWeb
    SET carname = ?, carbrand = ?, carmodel = ?, carprice = ?, description = ?
    WHERE id = ?
  `);
  const result = stmt.run(car.carname, car.carbrand, car.carmodel, car.carprice, car.description, id);
  db.close();
  return result.changes > 0;
}

// Delete car from specific database
export function deleteCar(dbName: 'DB-A' | 'DB-B', id: number): boolean {
  const db = dbName === 'DB-A' ? getDbA() : getDbB();
  const stmt = db.prepare('DELETE FROM TBCarsWeb WHERE id = ?');
  const result = stmt.run(id);
  db.close();
  return result.changes > 0;
}

// Search cars based on microservice rules
export function searchCars(ms: 'MS1' | 'MS2' | 'MS3', query: string): CarWithSource[] {
  const cars: CarWithSource[] = [];
  const searchPattern = `%${query}%`;
  
  const searchInDb = (db: Database.Database, source: 'DB-A' | 'DB-B') => {
    const stmt = db.prepare(`
      SELECT * FROM TBCarsWeb
      WHERE carname LIKE ? OR carbrand LIKE ? OR carmodel LIKE ? OR description LIKE ?
      ORDER BY id DESC
    `);
    const rows = stmt.all(searchPattern, searchPattern, searchPattern, searchPattern) as Car[];
    return rows.map(car => ({ ...car, source }));
  };
  
  if (ms === 'MS1') {
    const dbA = getDbA();
    cars.push(...searchInDb(dbA, 'DB-A'));
    dbA.close();
  }
  else if (ms === 'MS2') {
    const dbA = getDbA();
    cars.push(...searchInDb(dbA, 'DB-A'));
    dbA.close();
    
    const dbB = getDbB();
    cars.push(...searchInDb(dbB, 'DB-B'));
    dbB.close();
  }
  else if (ms === 'MS3') {
    const dbB = getDbB();
    cars.push(...searchInDb(dbB, 'DB-B'));
    dbB.close();
    
    const dbA = getDbA();
    cars.push(...searchInDb(dbA, 'DB-A'));
    dbA.close();
  }
  
  return cars;
}

// Get database info for microservice
export function getDatabaseInfo(ms: 'MS1' | 'MS2' | 'MS3'): { databases: string[]; primary: string } {
  if (ms === 'MS1') {
    return { databases: ['DB-A'], primary: 'DB-A' };
  } else if (ms === 'MS2') {
    return { databases: ['DB-A', 'DB-B'], primary: 'DB-A' };
  } else {
    return { databases: ['DB-B', 'DB-A'], primary: 'DB-B' };
  }
}
