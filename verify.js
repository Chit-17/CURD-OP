const db = require('./config/db');

async function verifyDatabase() {
  try {
    await db.connect();
    
    console.log('=== DATABASE VERIFICATION ===\n');
    
    // Count documents in each collection
    const bookCount = await db.getCollection('books').countDocuments();
    const authorCount = await db.getCollection('authors').countDocuments();
    const genreCount = await db.getCollection('genres').countDocuments();
    
    console.log(`📚 Books: ${bookCount}`);
    console.log(`✍️ Authors: ${authorCount}`);
    console.log(`🏷️ Genres: ${genreCount}`);
    console.log();
    
    // Show sample documents
    console.log('Sample Books:');
    const sampleBooks = await db.getCollection('books').find().limit(3).toArray();
    sampleBooks.forEach(book => {
      console.log(`- ${book.title} (${book.publishedYear}) - ${book.availableCopies} copies`);
    });
    
    console.log('\nSample Authors:');
    const sampleAuthors = await db.getCollection('authors').find().limit(3).toArray();
    sampleAuthors.forEach(author => {
      console.log(`- ${author.fullName} (${author.nationality}, ${author.birthYear})`);
    });
    
    console.log('\nSample Genres:');
    const sampleGenres = await db.getCollection('genres').find().limit(3).toArray();
    sampleGenres.forEach(genre => {
      console.log(`- ${genre.name}: ${genre.description}`);
    });
    
    console.log('\n✅ Database verification completed successfully!');
    
  } catch (error) {
    console.error('❌ Database verification failed:', error);
  } finally {
    await db.close();
  }
}

if (require.main === module) {
  verifyDatabase();
}

module.exports = verifyDatabase;