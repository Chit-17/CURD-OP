const db = require('./config/db');
const Book = require('./models/Book');
const Author = require('./models/Author');
const Genre = require('./models/Genre');

async function populateSampleData() {
  console.log('📚 Populating library with sample data...\n');

  try {
    // Connect to database
    await db.connect();
    console.log('✅ Database connected successfully\n');

    // Clear existing data
    console.log('🗑️ Clearing existing data...');
    await db.getCollection('books').deleteMany({});
    await db.getCollection('authors').deleteMany({});
    await db.getCollection('genres').deleteMany({});
    console.log('✅ Existing data cleared\n');

    // Create Genres
    console.log('🏷️ Creating genres...');
    const fictionGenre = await Genre.create({
      name: "Fiction",
      description: "Literary works of imaginative storytelling"
    });

    const dystopianGenre = await Genre.create({
      name: "Dystopian",
      description: "Fiction that explores societies in bleak, oppressive futures"
    });

    const mysteryGenre = await Genre.create({
      name: "Mystery",
      description: "Fiction focused on the investigation of a crime or puzzle"
    });

    const sciFiGenre = await Genre.create({
      name: "Science Fiction",
      description: "Fiction based on imagined future scientific or technological advances"
    });

    const romanceGenre = await Genre.create({
      name: "Romance",
      description: "Fiction focused on love and romantic relationships"
    });

    console.log('✅ Genres created\n');

    // Create Authors
    console.log('✍️ Creating authors...');
    const harperLee = await Author.create({
      firstName: "Harper",
      lastName: "Lee",
      fullName: "Harper Lee",
      birthYear: 1926,
      deathYear: 2016,
      nationality: "American",
      biography: "American novelist best known for 'To Kill a Mockingbird', which won the Pulitzer Prize"
    });

    const georgeOrwell = await Author.create({
      firstName: "George",
      lastName: "Orwell",
      fullName: "George Orwell",
      birthYear: 1903,
      deathYear: 1950,
      nationality: "British",
      biography: "English novelist, essayist, journalist and critic, famous for '1984' and 'Animal Farm'"
    });

    const agathaChristie = await Author.create({
      firstName: "Agatha",
      lastName: "Christie",
      fullName: "Agatha Christie",
      birthYear: 1890,
      deathYear: 1976,
      nationality: "British",
      biography: "English writer known for her detective novels, especially those featuring Hercule Poirot"
    });

    const isaacAsimov = await Author.create({
      firstName: "Isaac",
      lastName: "Asimov",
      fullName: "Isaac Asimov",
      birthYear: 1920,
      deathYear: 1992,
      nationality: "American",
      biography: "American writer and professor of biochemistry, known for science fiction works"
    });

    const janeAusten = await Author.create({
      firstName: "Jane",
      lastName: "Austen",
      fullName: "Jane Austen",
      birthYear: 1775,
      deathYear: 1817,
      nationality: "British",
      biography: "English novelist known for her romantic fiction set among the landed gentry"
    });

    console.log('✅ Authors created\n');

    // Create Books
    console.log('📚 Creating books...');
    const books = [
      // Harper Lee books
      await Book.create({
        title: "To Kill a Mockingbird",
        authorId: harperLee.insertedId,
        genreId: fictionGenre.insertedId,
        isbn: "978-0-06-112008-4",
        publishedYear: 1960,
        pages: 281,
        availableCopies: 5,
        totalCopies: 5,
        description: "A gripping tale of racial injustice and moral growth in the American South",
        tags: ["classic", "coming-of-age", "social-justice"]
      }),

      await Book.create({
        title: "Go Set a Watchman",
        authorId: harperLee.insertedId,
        genreId: fictionGenre.insertedId,
        isbn: "978-0-06-240985-2",
        publishedYear: 2015,
        pages: 279,
        availableCopies: 3,
        totalCopies: 3,
        description: "A sequel to To Kill a Mockingbird, featuring an adult Scout Finch",
        tags: ["sequel", "family", "social-change"]
      }),

      // George Orwell books
      await Book.create({
        title: "1984",
        authorId: georgeOrwell.insertedId,
        genreId: dystopianGenre.insertedId,
        isbn: "978-0-452-28423-4",
        publishedYear: 1949,
        pages: 328,
        availableCopies: 7,
        totalCopies: 7,
        description: "Dystopian novel about totalitarian surveillance and mind control",
        tags: ["dystopian", "political", "surveillance"]
      }),

      await Book.create({
        title: "Animal Farm",
        authorId: georgeOrwell.insertedId,
        genreId: dystopianGenre.insertedId,
        isbn: "978-0-452-28424-1",
        publishedYear: 1945,
        pages: 112,
        availableCopies: 4,
        totalCopies: 4,
        description: "Satirical novella about farm animals who rebel against their human farmer",
        tags: ["allegory", "political", "satire"]
      }),

      // Agatha Christie books
      await Book.create({
        title: "Murder on the Orient Express",
        authorId: agathaChristie.insertedId,
        genreId: mysteryGenre.insertedId,
        isbn: "978-0-06-269366-2",
        publishedYear: 1934,
        pages: 256,
        availableCopies: 6,
        totalCopies: 6,
        description: "Hercule Poirot investigates a murder aboard the famous Orient Express",
        tags: ["detective", "mystery", "classic"]
      }),

      await Book.create({
        title: "And Then There Were None",
        authorId: agathaChristie.insertedId,
        genreId: mysteryGenre.insertedId,
        isbn: "978-0-06-289745-1",
        publishedYear: 1939,
        pages: 264,
        availableCopies: 8,
        totalCopies: 8,
        description: "Ten strangers are invited to an isolated mansion and murdered one by one",
        tags: ["thriller", "mystery", "isolated-setting"]
      }),

      // Isaac Asimov books
      await Book.create({
        title: "Foundation",
        authorId: isaacAsimov.insertedId,
        genreId: sciFiGenre.insertedId,
        isbn: "978-0-553-29335-7",
        publishedYear: 1951,
        pages: 244,
        availableCopies: 4,
        totalCopies: 4,
        description: "The first novel in Asimov's Foundation series about the fall of a galactic empire",
        tags: ["space-opera", "science-fiction", "epic"]
      }),

      await Book.create({
        title: "I, Robot",
        authorId: isaacAsimov.insertedId,
        genreId: sciFiGenre.insertedId,
        isbn: "978-0-553-29337-1",
        publishedYear: 1950,
        pages: 224,
        availableCopies: 5,
        totalCopies: 5,
        description: "A collection of nine short stories about the interaction between humans and robots",
        tags: ["robotics", "science-fiction", "short-stories"]
      }),

      // Jane Austen books
      await Book.create({
        title: "Pride and Prejudice",
        authorId: janeAusten.insertedId,
        genreId: romanceGenre.insertedId,
        isbn: "978-0-14-143951-8",
        publishedYear: 1813,
        pages: 432,
        availableCopies: 9,
        totalCopies: 9,
        description: "A romantic novel of manners set in Georgian society",
        tags: ["romance", "classic", "social-commentary"]
      }),

      await Book.create({
        title: "Sense and Sensibility",
        authorId: janeAusten.insertedId,
        genreId: romanceGenre.insertedId,
        isbn: "978-0-14-143966-2",
        publishedYear: 1811,
        pages: 409,
        availableCopies: 3,
        totalCopies: 3,
        description: "The story of the Dashwood sisters and their quest for love and security",
        tags: ["romance", "family", "sisters"]
      })
    ];

    console.log(`✅ ${books.length} books created\n`);

    // Display summary
    console.log('📊 Library Summary:');
    const totalBooks = await Book.findAll();
    const totalAuthors = await Author.findAll();
    const totalGenres = await Genre.findAll();
    
    console.log(`📚 Total Books: ${totalBooks.length}`);
    console.log(`✍️ Total Authors: ${totalAuthors.length}`);
    console.log(`🏷️ Total Genres: ${totalGenres.length}`);
    
    console.log('\n🎉 Sample data population completed successfully!');
    
    return {
      books: totalBooks,
      authors: totalAuthors,
      genres: totalGenres
    };

  } catch (error) {
    console.error('❌ Error populating sample data:', error);
    throw error;
  }
}

async function demonstrateSearchQueries() {
  console.log('\n🔍 Demonstrating search queries...\n');

  try {
    // Book searches
    console.log('1. Books with "the" in title:');
    const booksWithThe = await Book.findByTitle("the");
    console.log(`   Found ${booksWithThe.length} books`);
    booksWithThe.slice(0, 3).forEach(book => {
      console.log(`   - ${book.title} (${book.publishedYear})`);
    });

    console.log('\n2. Books published between 1940-1960:');
    const booksByYear = await Book.getBooksByYearRange(1940, 1960);
    console.log(`   Found ${booksByYear.length} books`);
    booksByYear.forEach(book => {
      console.log(`   - ${book.title} by ${book.authorId} (${book.publishedYear})`);
    });

    console.log('\n3. Available books (copies > 0):');
    const availableBooks = await Book.getAvailableBooks();
    console.log(`   Found ${availableBooks.length} available books`);
    availableBooks.slice(0, 5).forEach(book => {
      console.log(`   - ${book.title} (${book.availableCopies} copies)`);
    });

    // Author searches
    console.log('\n4. Authors with "George" in name:');
    const georgeAuthors = await Author.findByName("George");
    console.log(`   Found ${georgeAuthors.length} authors`);
    georgeAuthors.forEach(author => {
      console.log(`   - ${author.fullName} (${author.nationality})`);
    });

    console.log('\n5. Authors born between 1900-1950:');
    const authorsByBirthYear = await Author.getAuthorsByBirthYearRange(1900, 1950);
    console.log(`   Found ${authorsByBirthYear.length} authors`);
    authorsByBirthYear.forEach(author => {
      console.log(`   - ${author.fullName} (born ${author.birthYear})`);
    });

    // Genre searches
    console.log('\n6. Popular genres:');
    const popularGenres = await Genre.getPopularGenres(5);
    popularGenres.forEach(genre => {
      console.log(`   - ${genre.name}: ${genre.bookCount} books`);
    });

    // Complex searches
    console.log('\n7. Complex search - British authors with available books:');
    const britishAuthors = await Author.findByNationality("British");
    for (const author of britishAuthors) {
      const authorBooks = await Book.findByAuthor(author._id);
      const availableAuthorBooks = authorBooks.filter(book => book.availableCopies > 0);
      if (availableAuthorBooks.length > 0) {
        console.log(`   ${author.fullName}: ${availableAuthorBooks.length} available books`);
      }
    }

  } catch (error) {
    console.error('❌ Error in search queries:', error);
  }
}

async function runDemo() {
  try {
    // Populate sample data
    await populateSampleData();
    
    // Demonstrate search queries
    await demonstrateSearchQueries();
    
    console.log('\n🎉 Demo completed successfully!');
    
  } catch (error) {
    console.error('❌ Demo failed:', error);
  } finally {
    await db.close();
  }
}

// Run if called directly
if (require.main === module) {
  runDemo();
}

module.exports = { populateSampleData, demonstrateSearchQueries, runDemo };