import { useEffect, useState } from "react";
import { getBooksByAuthor } from "../../services/openlibrary";
import { useNavigate } from "react-router";

interface bookListProps {
  author: string;
}

export default function BookList(p: bookListProps) {
  console.log(p.author);
  type Docs = {
    author_key: string[]
    key: string;
    title: string;
    description: string;
  };

  type BookListJson = {
    docs: Docs[];
  };

  const [bookList, setBookList] = useState<BookListJson | null>(null);

  useEffect(() => {
    getBooksByAuthor(p.author).then((data) => setBookList(data));
  }, []);

  const navigate = useNavigate();
  return (
    <ul>
      {bookList?.docs.map((docs) => (
        <li key={docs.key}>
          <h2>{docs.title}</h2>
          <p>{docs.description}</p>
          <button type="button" onClick={() => { console.log(docs.key); navigate(`/book/${docs.key}`)}}>Show details</button>
        </li>
      ))}
    </ul>
  );
}
