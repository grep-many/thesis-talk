import { HeroSection, BookCard } from "@/components";
import { sampleBooks } from "@/constants";

 const Page = async ({ searchParams }: { searchParams: Promise<{ query?: string }> }) => {
  const { query } = await searchParams;

  // const bookResults = await getAllBooks(query);
  const books = sampleBooks;
  // const books = bookResults.success ? (bookResults.data ?? []) : [];

  return (
    <main className="wrapper container">
      <HeroSection />

      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <h2 className="font-serif text-3xl font-bold text-[#212a3b]">Recent Books</h2>
        {/* <Search /> */}
      </div>

      <div className="library-books-grid">
        {books.map((book) => (
          <BookCard
            key={book._id}
            title={book.title}
            author={book.author}
            coverURL={book.coverURL}
            slug={book.slug}
          />
        ))}
      </div>
    </main>
  );
 };

 export default Page