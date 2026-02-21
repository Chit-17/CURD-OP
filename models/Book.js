const db = require('../config/db');

class Book {
  constructor() {
    this.collectionName = 'books';
  }

  // Get books collection
  getCollection() {
    return db.getCollection(this.collectionName);
  }

  // CREATE operations
  async create(bookData) {
    try {
      const collection = this.getCollection();
      const result = await collection.insertOne({
        ...bookData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`📚 Book created with ID: ${result.insertedId}`);
      return result;
    } catch (error) {
      console.error('Error creating book:', error);
      throw error;
    }
  }

  // READ operations
  async findAll() {
    try {
      const collection = this.getCollection();
      return await collection.find({}).toArray();
    } catch (error) {
      console.error('Error finding books:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      console.error('Error finding book by ID:', error);
      throw error;
    }
  }

  async findByTitle(title) {
    try {
      const collection = this.getCollection();
      return await collection.find({ title: { $regex: title, $options: 'i' } }).toArray();
    } catch (error) {
      console.error('Error finding book by title:', error);
      throw error;
    }
  }

  async findByAuthor(authorId) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      return await collection.find({ authorId: new ObjectId(authorId) }).toArray();
    } catch (error) {
      console.error('Error finding books by author:', error);
      throw error;
    }
  }

  async findByGenre(genreId) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      return await collection.find({ genreId: new ObjectId(genreId) }).toArray();
    } catch (error) {
      console.error('Error finding books by genre:', error);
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
      console.log(`📚 Book updated: ${result.modifiedCount} document(s) modified`);
      return result;
    } catch (error) {
      console.error('Error updating book:', error);
      throw error;
    }
  }

  // DELETE operations
  async deleteById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      console.log(`📚 Book deleted: ${result.deletedCount} document(s) deleted`);
      return result;
    } catch (error) {
      console.error('Error deleting book:', error);
      throw error;
    }
  }

  // Advanced queries
  async searchBooks(query) {
    try {
      const collection = this.getCollection();
      const searchCriteria = {};
      
      if (query.title) {
        searchCriteria.title = { $regex: query.title, $options: 'i' };
      }
      if (query.authorId) {
        const { ObjectId } = require('mongodb');
        searchCriteria.authorId = new ObjectId(query.authorId);
      }
      if (query.genreId) {
        const { ObjectId } = require('mongodb');
        searchCriteria.genreId = new ObjectId(query.genreId);
      }
      if (query.isbn) {
        searchCriteria.isbn = query.isbn;
      }
      if (query.publishedYear) {
        searchCriteria.publishedYear = query.publishedYear;
      }
      
      return await collection.find(searchCriteria).toArray();
    } catch (error) {
      console.error('Error searching books:', error);
      throw error;
    }
  }

  async getBooksByYearRange(startYear, endYear) {
    try {
      const collection = this.getCollection();
      return await collection.find({
        publishedYear: { $gte: startYear, $lte: endYear }
      }).toArray();
    } catch (error) {
      console.error('Error getting books by year range:', error);
      throw error;
    }
  }

  async getAvailableBooks() {
    try {
      const collection = this.getCollection();
      return await collection.find({ availableCopies: { $gt: 0 } }).toArray();
    } catch (error) {
      console.error('Error getting available books:', error);
      throw error;
    }
  }
}

module.exports = new Book();