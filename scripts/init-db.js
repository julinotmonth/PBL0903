const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Ensure databases directory exists
const dbDir = path.join(__dirname, '..', 'databases');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Database paths
const DB_A_PATH = path.join(dbDir, 'DB-A.db');
const DB_B_PATH = path.join(dbDir, 'DB-B.db');

// Sample data for DB-A
const sampleDataA = [
  { carname: 'Civic', carbrand: 'Honda', carmodel: '2024', carprice: '25000', description: 'Reliable sedan from MS1' },
  { carname: 'Camry', carbrand: 'Toyota', carmodel: '2024', carprice: '28000', description: 'Popular mid-size sedan' },
  { carname: 'Mustang', carbrand: 'Ford', carmodel: '2024', carprice: '45000', description: 'Iconic American muscle car' },
  { carname: 'Model 3', carbrand: 'Tesla', carmodel: '2024', carprice: '42000', description: 'Electric vehicle' },
  { carname: 'Accord', carbrand: 'Honda', carmodel: '2023', carprice: '30000', description: 'Premium Honda sedan' },
];

// Sample data for DB-B
const sampleDataB = [
  { carname: 'X5', carbrand: 'BMW', carmodel: '2024', carprice: '65000', description: 'Luxury SUV from MS3' },
  { carname: 'GLE', carbrand: 'Mercedes', carmodel: '2024', carprice: '70000', description: 'Premium German SUV' },
  { carname: 'Q7', carbrand: 'Audi', carmodel: '2024', carprice: '60000', description: 'Spacious luxury SUV' },
  { carname: '911', carbrand: 'Porsche', carmodel: '2024', carprice: '120000', description: 'Iconic sports car' },
  { carname: 'Range Rover', carbrand: 'Land Rover', carmodel: '2024', carprice: '95000', description: 'British luxury off-roader' },
];

function initDatabase(dbPath, sampleData, dbName) {
  console.log(`\n📦 Initializing ${dbName}...`);
  
  // Delete existing database
  if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log(`  ✓ Removed existing ${dbName}`);
  }
  
  const db = new Database(dbPath);
  
  // Create table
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
  console.log(`  ✓ Created TBCarsWeb table`);
  
  // Insert sample data
  const stmt = db.prepare(`
    INSERT INTO TBCarsWeb (carname, carbrand, carmodel, carprice, description)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  for (const car of sampleData) {
    stmt.run(car.carname, car.carbrand, car.carmodel, car.carprice, car.description);
  }
  console.log(`  ✓ Inserted ${sampleData.length} sample cars`);
  
  // Verify data
  const count = db.prepare('SELECT COUNT(*) as count FROM TBCarsWeb').get();
  console.log(`  ✓ Total records: ${count.count}`);
  
  db.close();
  console.log(`  ✓ ${dbName} initialized successfully!`);
}

console.log('🚗 Car Microservice Database Initialization');
console.log('==========================================');

initDatabase(DB_A_PATH, sampleDataA, 'DB-A');
initDatabase(DB_B_PATH, sampleDataB, 'DB-B');

console.log('\n✅ All databases initialized successfully!');
console.log('\n📊 Database Mapping:');
console.log('  • MS1 → DB-A (Port: /api/ms1)');
console.log('  • MS2 → DB-A (Port: /api/ms2)');
console.log('  • MS3 → DB-B (Port: /api/ms3)');
console.log('\n🚀 Run "npm run dev" to start the application');
