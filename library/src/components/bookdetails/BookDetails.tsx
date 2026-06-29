import { useEffect, useState } from "react";
import { getBookDetailsByOlid } from "../../services/openlibrary";
import { useParams } from "react-router";

export default function BookDetails() {
  const { olid } = useParams();

  const [bookDetails, setBookDetails] = useState<Details | null>(null);

  type Details = {
    description: {
      type: string;
      value: string;
    };
    title: string;
    covers: number[];
  };

  useEffect(() => {
    console.log(olid)
    if (olid != undefined) {
      getBookDetailsByOlid(olid).then((r) => setBookDetails(r));
    }
  }, []);

  return (
    <section>
      <h1>{bookDetails?.title}</h1>
      <p>{bookDetails?.description.value}</p>
    </section>
    // <section className="bookdetails">
    //   <h2>{p.title}</h2>
    //   <p className="author">{p.author_name}</p>
    //   <p className="description">{p.description}</p>
    // </section>
  );
}
