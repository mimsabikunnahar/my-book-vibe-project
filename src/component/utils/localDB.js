const getAllReadListFromLocalDB = () => {
  const allReadList = localStorage.getItem("storedBooks");
  console.log(allReadList, 'read from local db');
  if (allReadList) return JSON.parse(allReadList);
  return [];
}

const addReadListToLocalDB = (book) => {
  console.log(book);
  const allBooks = getAllReadListFromLocalDB();
  const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId);
  if (isAlreadyExist) {
    
  }
  else {
    allBooks.push(book);
    localStorage.setItem("storedBooks", JSON.stringify(allBooks));
  }

}

export{addReadListToLocalDB, getAllReadListFromLocalDB}