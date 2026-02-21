const db = require('../config/db');

class Author {
  constructor() {
    this.collectionName = 'authors';
  }

  // Get authors collection
  getCollection() {
    return db.getCollection(this.collectionName);
  }

  // CREATE operations
  async create(authorData) {
    try {
      const collection = this.getCollection();
      const result = await collection.insertOne({
        ...authorData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`✍️ Author created with ID: ${result.insertedId}`);
      return result;
    } catch (error) {
      console.error('Error creating author:', error);
      throw error;
    }
  }

  // READ operations
  async findAll() {
    try {
      const collection = this.getCollection();
      return await collection.find({}).toArray();
    } catch (error) {
      console.error('Error finding authors:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      return await collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      console.error('Error finding author by ID:', error);
      throw error;
    }
  }

  async findByName(name) {
    try {
      const collection = this.getCollection();
      return await collection.find({ 
        $or: [
          { firstName: { $regex: name, $options: 'i' } },
          { lastName: { $regex: name, $options: 'i' } },
          { fullName: { $regex: name, $options: 'i' } }
        ]
      }).toArray();
    } catch (error) {
      console.error('Error finding author by name:', error);
      throw error;
    }
  }

  async findByNationality(nationality) {
    try {
      const collection = this.getCollection();
      return await collection.find({ nationality: { $regex: nationality, $options: 'i' } }).toArray();
    } catch (error) {
      console.error('Error finding authors by nationality:', error);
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
      console.log(`✍️ Author updated: ${result.modifiedCount} document(s) modified`);
      return result;
    } catch (error) {
      console.error('Error updating author:', error);
      throw error;
    }
  }

  // DELETE operations
  async deleteById(id) {
    try {
      const collection = this.getCollection();
      const { ObjectId } = require('mongodb');
      const result = await collection.deleteOne({ _id: new ObjectId(id) });
      console.log(`✍️ Author deleted: ${result.deletedCount} document(s) deleted`);
      return result;
    } catch (error) {
      console.error('Error deleting author:', error);
      throw error;
    }
  }

  // Advanced queries
  async getAuthorsWithBooksCount() {
    try {
      const collection = this.getCollection();
      const authors = await collection.find({}).toArray();
      
      // Get book counts for each author
      const bookModel = require('./Book');
      const authorsWithCount = [];
      
      for (const author of authors) {
        const books = await bookModel.findByAuthor(author._id);
        authorsWithCount.push({
          ...author,
          bookCount: books.length
        });
      }
      
      return authorsWithCount;
    } catch (error) {
      console.error('Error getting authors with book counts:', error);
      throw error;
    }
  }

  async getAuthorsByBirthYearRange(startYear, endYear) {
    try {
      const collection = this.getCollection();
      return await collection.find({
        birthYear: { $gte: startYear, $lte: endYear }
      }).toArray();
    } catch (error) {
      console.error('Error getting authors by birth year range:', error);
      throw error;
    }
  }

  async searchAuthors(query) {
    try {
      const collection = this.getCollection();
      const searchCriteria = {};
      
      if (query.name) {
        searchCriteria.$or = [
          { firstName: { $regex: query.name, $options: 'i' } },
          { lastName: { $regex: query.name, $options: 'i' } },
          { fullName: { $regex: query.name, $options: 'i' } }
        ];
      }
      if (query.nationality) {
        searchCriteria.nationality = { $regex: query.nationality, $options: 'i' };
      }
      if (query.birthYear) {
        searchCriteria.birthYear = query.birthYear;
      }
      
      return await collection.find(searchCriteria).toArray();
    } catch (error) {
      console.error('Error searching authors:', error);
      throw error;
    }
  }
}

module.exports = new Author();