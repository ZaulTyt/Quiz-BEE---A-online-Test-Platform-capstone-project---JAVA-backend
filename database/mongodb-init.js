// MongoDB Initialization Script for Quiz Bee
// Run this script to initialize the database with default data
// Usage: mongosh quizbee --file mongodb-init.js

print("=== Quiz Bee MongoDB Initialization ===");

// Switch to quizbee database
db = db.getSiblingDB('quizbee');

// Create collections
db.createCollection('users');
db.createCollection('tests');
db.createCollection('results');

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });
db.tests.createIndex({ createdAt: -1 });
db.results.createIndex({ userId: 1 });
db.results.createIndex({ testId: 1 });
db.results.createIndex({ dateTaken: -1 });

print("✓ Collections and indexes created");

// Note: Default users and tests are created by Spring Boot DataLoader
// This script ensures the database structure is ready

print("=== Database ready for Quiz Bee ===");
print("MongoDB running on: mongodb://localhost:27017/quizbee");