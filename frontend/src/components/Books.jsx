import { useState, useEffect } from "react";

function Books () {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    const [releaseYear, setReleaseYear] = useState(0);
    
    const fetchBooks = async () => {
        try {
          const response = await fetch("http://127.0.0.1:8000/api/books/");
          const data = await response.json();
          setBooks(data);
        } catch (err) {
          console.log(err);
        }
    };
    
    useEffect(() => {
        fetchBooks();
    }, []);

    // post req
    const addBook = async () => {
      const bookData = {
        title: title,
        release_year: releaseYear,
      };
      try {
      const response = await fetch("http://127.0.0.1:8000/api/books/create/", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });
      const data = await response.json()
      setBooks((prev) => [...prev, data]);
    } catch (err) {
      console.log(err);
    }
};

return (
    <>
       <h1>Book Website</h1>
       <div>
        <input type="text" 
        placeholder='Book Title...' 
        onChange={(e) => setTitle(e.target.value)}
        />
        <input type="number" 
        placeholder='Release Year...' 
        onChange={(e) => setReleaseYear(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
       </div>
       {books.map((book) => (
        <div style={{ padding: '12px', marginBottom: '4px' }}>
          <p>Title: {book.title}</p>
          <p>Release Year: {book.release_year}</p>
          <input type="text" placeholder="New Title..." />
          <button>Change Title</button>
        </div>
       ))}
    </>
 )
}

export default Books