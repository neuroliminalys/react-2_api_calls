// https://openlibrary.org/search.json?q=stephen+king&mode=everything&fields=key,title,author_name,description&language=fre

export async function getBooksByAuthor(author: string) {
  author = author.trim().toLowerCase().split(" ").join("%20");
  return await fetch(
    // `https://openlibrary.org/search.json?q=${author}&mode=everything&fields=key,title,author_name,description&language=fre`,
    `https://openlibrary.org/search.json?q=${author}`
  ).then((resp) => resp.json());
}

export async function getBookDetailsByOlid(olid: string) {
  olid = olid.trim();
  console.log("checkpoint")
  return await fetch(`https://openlibrary.org/works/OL14917547W.json`)
    .then((resp) => resp.json())
    .catch((e) =>
      console.error(
        "Fetch failed : Couldn't retrieve bookdetails by OLID Details : \n",
        e,
      ),
    );
}

// getBooksByAuthor("Stephen King")
//   .then((r) => console.log(r))
//   .catch(() =>
//     console.error("Fetch failed : Couldn't retrieve booklist by author"),
//   ); 
getBookDetailsByOlid("OL14917547W").then((r) => console.log(r));
