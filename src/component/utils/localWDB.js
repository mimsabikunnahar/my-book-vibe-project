const getAllWishListFromLocalDB = () => {
  const allWishList = localStorage.getItem("wishList");
  console.log(allWishList, 'read from local db');
  if (allWishList) return JSON.parse(allWishList);
  return [];
}

const addWishListToLocalDB = (book) => {
  console.log(book);
  const allBooks = getAllWishListFromLocalDB();
  const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId);
  if (isAlreadyExist) {

  }
  else {
    allBooks.push(book);
    localStorage.setItem("wishList", JSON.stringify(allBooks));
  }

}

export { addWishListToLocalDB, getAllWishListFromLocalDB }