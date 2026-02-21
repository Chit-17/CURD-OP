const db = require('../config/db');

class Genre {
  constructor() {
    this.collectionName = 'genres';
  }

  // Get genres collection
  getCollection() {
    return db.getCollection(this.collectionName);
  }

  // CREATE operations
  async create(genreData) {
    try {
      const collection = this.getCollection();
      const result = await collection.insertOne({
        ...genreData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`🏷️ Genre created with ID: ${result.insertedId}`);
      return result;
    } catch (error) {
      console.error('Error creating genre:', error);
      throw error;
    }
  }

  // READ operations
  async findAll() {
    try {
      const collection = this.getCollection();
      return await collection.find({}).toArray();
    } catch (error) {
      console.error('Error finding genres:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      console.error('Error finding genre by ID:', error);
      throw error;
    }
  }

  async findByName(name) {
    try {
      const collection = this.getCollection();
      return await collection.findOne({ name: { $regex: name, $options: 'i' } });
    } catch (error) {
      console.error('Error finding genre by name:', error);
      throw error;
    }
  }

  // UPDATE operations
  async updateById(id, updateData) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      const result = await collection.updateOne(
        { _id: new ObjectId(id) },
        { 
          $set: { 
            ...updateData, 
            updatedAt: new Date() 
          } 
        }
      );
      console.log(`🏷️ Genre updated: ${result.modifiedCount} document(s) modified`);
      return result;
    } catch (error) {
      console.error('Error updating genre:', error);
      throw error;
    }
  }

  // DELETE operations
  async deleteById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      console.log(`🏷️ Genre deleted: ${result.deletedCount} document(s) deleted`);
      return result;
    } catch (error) {
      console.error('Error deleting genre:', error);
      throw error;
    }
  }

  // Advanced queries
  async getGenresWithBookCount() {
    try {
      const collection = this.getCollection();
      const genres = await collection.find({}).toArray();
      
      // Get book counts for each genre
      const bookModel = require('./Book');
      const genresWithCount = [];
      
      for (const genre of genres) {
        const books = await bookModel.findByGenre(genre._id);
        genresWithCount.push({
          ...genre,
          bookCount: books.length
        });
      }
      
      return genresWithCount;
    } catch (error) {
      console.error('Error getting genres with book counts:', error);
      throw error;
    }
  }

  async searchGenres(query) {
    try {
      const collection = this.getCollection();
      const searchCriteria = {};
      
      if (query.name) {
        searchCriteria.name = { $regex: query.name, $options: 'i' };
      }
      if (query.description) {
        searchCriteria.description = { $regex: query.description, $options: 'i' };
      }
      
      return await collection.find(searchCriteria).toArray();
    } catch (error) {
      console.error('Error searching genres:', error);
      throw error;
    }
  }

  // Utility methods
  async getPopularGenres(limit = 5) {
    try {
      const genresWithCount = await this.getGenresWithBookCount();
      return genresWithCount
        .sort((a, b) => b.bookCount - a.bookCount)
        .slice(0, limit);
    } catch (error) {
      console.error('Error getting popular genres:', error);
      throw error;
    }
  }
}

module.exports = new Genre();