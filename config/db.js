const { MongoClient } = require('mongodb');

// MongoDB connection URI
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/';

// Database name
const dbName = 'library_system';

class Database {
  constructor() {
    this.client = null;
    this.db = null;
  }

  // Connect to MongoDB
  async connect() {
    try {
      this.client = new MongoClient(uri);
      await this.client.connect();
      this.db = this.client.db(dbName);
      console.log('✅ Connected to MongoDB successfully');
      return this.db;
    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      throw error;
    }
  }

  // Get database instance
  getDB() {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  // Get collection
  getCollection(collectionName) {
    return this.getDB().collection(collectionName);
  }

  // Close connection
  async close() {
    if (this.client) {
      await this.client.close();
      console.log('Disconnected from MongoDB');
    }
  }

  // Check connection status
  isConnected() {
    return this.client && this.client.topology && this.client.topology.isConnected();
  }
}

// Export singleton instance
module.exports = new Database();