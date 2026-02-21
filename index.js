const db = require('./config/db');
const Book = require('./models/Book');
const Author = require('./models/Author');
const Genre = require('./models/Genre');

class LibrarySystem {
  constructor() {
    this.isConnected = false;
  }

  // Initialize database connection
  async initialize() {
    try {
      await db.connect();
      this.isConnected = true;
      console.log('📚 Library System initialized successfully!');
    } catch (error) {
      console.error('Failed to initialize library system:', error);
      throw error;
    }
  }

  // Close database connection
  async close() {
    try {
      await db.close();
      this.isConnected = false;
      console.log('Library System closed.');
    } catch (error) {
      console.error('Error closing library system:', error);
    }
  }

  // BOOK CRUD OPERATIONS
  async demonstrateBookCRUD() {
    console.log('\n=== BOOK CRUD OPERATIONS ===');
    
    // CREATE
    console.log('\n1. Creating books...');
    const book1 = await Book.create({
      title: "To Kill a Mockingbird",
      authorId: "605c72ef1c9d440000123456",
      genreId: "605c72ef1c9d440000678901",
      isbn: "978-0-06-112008-4",
      publishedYear: 1960,
      pages: 281,
      availableCopies: 3,
      description: "A gripping tale of racial injustice and moral growth in the American South"
    });

    const book2 = await Book.create({
      title: "1984",
      authorId: "605c72ef1c9d440000123457",
      genreId: "605c72ef1c9d440000678902",
      isbn: "978-0-452-28423-4",
      publishedYear: 1949,
      pages: 328,
      availableCopies: 2,
      description: "Dystopian novel about totalitarian surveillance and mind control"
    });

    // READ
    console.log('\n2. Reading books...');
    const allBooks = await Book.findAll();
    console.log(`Found ${allBooks.length} books in the library`);

    if (allBooks.length > 0) {
      console.log('\nSample book details:');
      console.log(`Title: ${allBooks[0].title}`);
      console.log(`ISBN: ${allBooks[0].isbn}`);
      console.log(`Published: ${allBooks[0].publishedYear}`);
    }

    // UPDATE
    console.log('\n3. Updating a book...');
    if (allBooks.length > 0) {
      const updateResult = await Book.updateById(allBooks[0]._id, {
        availableCopies: 5,
        pages: 300
      });
      console.log(`Updated ${updateResult.modifiedCount} book(s)`);
    }

    // DELETE
    console.log('\n4. Deleting a book...');
    // Let's create a temporary book to delete
    const tempBook = await Book.create({
      title: "Temporary Book",
      authorId: "605c72ef1c9d440000123456",
      genreId: "605c72ef1c9d440000678901",
      isbn: "978-0-00-000000-0",
      publishedYear: 2024,
      pages: 100,
      availableCopies: 1,
      description: "Book to be deleted"
    });

    const deleteResult = await Book.deleteById(tempBook.insertedId);
    console.log(`Deleted ${deleteResult.deletedCount} book(s)`);
  }

  // AUTHOR CRUD OPERATIONS
  async demonstrateAuthorCRUD() {
    console.log('\n=== AUTHOR CRUD OPERATIONS ===');
    
    // CREATE
    console.log('\n1. Creating authors...');
    const author1 = await Author.create({
      firstName: "Harper",
      lastName: "Lee",
      fullName: "Harper Lee",
      birthYear: 1926,
      nationality: "American",
      biography: "American novelist best known for To Kill a Mockingbird"
    });

    const author2 = await Author.create({
      firstName: "George",
      lastName: "Orwell",
      fullName: "George Orwell",
      birthYear: 1903,
      nationality: "British",
      biography: "English novelist, essayist, journalist and critic"
    });

    // READ
    console.log('\n2. Reading authors...');
    const allAuthors = await Author.findAll();
    console.log(`Found ${allAuthors.length} authors in the library`);

    if (allAuthors.length > 0) {
      console.log('\nSample author details:');
      console.log(`Name: ${allAuthors[0].fullName}`);
      console.log(`Nationality: ${allAuthors[0].nationality}`);
      console.log(`Born: ${allAuthors[0].birthYear}`);
    }

    // UPDATE
    console.log('\n3. Updating an author...');
    if (allAuthors.length > 0) {
      const updateResult = await Author.updateById(allAuthors[0]._id, {
        biography: "Updated biography with more details"
      });
      console.log(`Updated ${updateResult.modifiedCount} author(s)`);
    }

    // DELETE
    console.log('\n4. Deleting an author...');
    // Create temporary author for deletion
    const tempAuthor = await Author.create({
      firstName: "Temporary",
      lastName: "Author",
      fullName: "Temporary Author",
      birthYear: 2000,
      nationality: "Test",
      biography: "Author to be deleted"
    });

    const deleteResult = await Author.deleteById(tempAuthor.insertedId);
    console.log(`Deleted ${deleteResult.deletedCount} author(s)`);
  }

  // GENRE CRUD OPERATIONS
  async demonstrateGenreCRUD() {
    console.log('\n=== GENRE CRUD OPERATIONS ===');
    
    // CREATE
    console.log('\n1. Creating genres...');
    const genre1 = await Genre.create({
      name: "Fiction",
      description: "Literary works of imaginative storytelling"
    });

    const genre2 = await Genre.create({
      name: "Dystopian",
      description: "Fiction that explores societies in bleak futures"
    });

    // READ
    console.log('\n2. Reading genres...');
    const allGenres = await Genre.findAll();
    console.log(`Found ${allGenres.length} genres in the library`);

    if (allGenres.length > 0) {
      console.log('\nSample genre details:');
      console.log(`Name: ${allGenres[0].name}`);
      console.log(`Description: ${allGenres[0].description}`);
    }

    // UPDATE
    console.log('\n3. Updating a genre...');
    if (allGenres.length > 0) {
      const updateResult = await Genre.updateById(allGenres[0]._id, {
        description: "Updated description with more details"
      });
      console.log(`Updated ${updateResult.modifiedCount} genre(s)`);
    }

    // DELETE
    console.log('\n4. Deleting a genre...');
    // Create temporary genre for deletion
    const tempGenre = await Genre.create({
      name: "Temporary Genre",
      description: "Genre to be deleted"
    });

    const deleteResult = await Genre.deleteById(tempGenre.insertedId);
    console.log(`Deleted ${deleteResult.deletedCount} genre(s)`);
  }

  // ADVANCED SEARCH QUERIES
  async demonstrateAdvancedQueries() {
    console.log('\n=== ADVANCED SEARCH QUERIES ===');
    
    // Book searches
    console.log('\n1. Searching books by title...');
    const booksByTitle = await Book.findByTitle("Mockingbird");
    console.log(`Found ${booksByTitle.length} books with "Mockingbird" in title`);

    console.log('\n2. Searching books by year range (1950-1970)...');
    const booksByYear = await Book.getBooksByYearRange(1950, 1970);
    console.log(`Found ${booksByYear.length} books published between 1950-1970`);

    console.log('\n3. Getting available books...');
    const availableBooks = await Book.getAvailableBooks();
    console.log(`Found ${availableBooks.length} available books`);

    // Author searches
    console.log('\n4. Searching authors by name...');
    const authorsByName = await Author.findByName("Harper");
    console.log(`Found ${authorsByName.length} authors with "Harper" in name`);

    console.log('\n5. Searching authors by nationality...');
    const americanAuthors = await Author.findByNationality("American");
    console.log(`Found ${americanAuthors.length} American authors`);

    // Genre searches
    console.log('\n6. Searching genres by name...');
    const fictionGenre = await Genre.findByName("Fiction");
    if (fictionGenre) {
      console.log(`Found genre: ${fictionGenre.name}`);
    }

    // Complex searches
    console.log('\n7. Complex book search...');
    const searchResults = await Book.searchBooks({
      title: "1984",
      publishedYear: 1949
    });
    console.log(`Found ${searchResults.length} books matching complex criteria`);
  }

  // RELATIONSHIP QUERIES
  async demonstrateRelationshipQueries() {
    console.log('\n=== RELATIONSHIP QUERIES ===');
    
    console.log('\n1. Getting authors with book counts...');
    const authorsWithCounts = await Author.getAuthorsWithBooksCount();
    authorsWithCounts.forEach(author => {
      console.log(`${author.fullName}: ${author.bookCount} books`);
    });

    console.log('\n2. Getting genres with book counts...');
    const genresWithCounts = await Genre.getGenresWithBookCount();
    genresWithCounts.forEach(genre => {
      console.log(`${genre.name}: ${genre.bookCount} books`);
    });

    console.log('\n3. Getting popular genres...');
    const popularGenres = await Genre.getPopularGenres(3);
    popularGenres.forEach(genre => {
      console.log(`${genre.name}: ${genre.bookCount} books`);
    });
  }

  // Run all demonstrations
  async runAllDemonstrations() {
    try {
      await this.initialize();
      
      await this.demonstrateBookCRUD();
      await this.demonstrateAuthorCRUD();
      await this.demonstrateGenreCRUD();
      await this.demonstrateAdvancedQueries();
      await this.demonstrateRelationshipQueries();
      
      console.log('\n🎉 All demonstrations completed successfully!');
      
    } catch (error) {
      console.error('Error during demonstrations:', error);
    } finally {
      await this.close();
    }
  }
}

// Export the library system
module.exports = LibrarySystem;

// Run if called directly
if (require.main === module) {
  const library = new LibrarySystem();
  library.runAllDemonstrations();
}