import React, { createContext, useEffect, useState } from 'react';
import {  toast } from 'react-toastify';
import { addReadListToLocalDB, getAllReadListFromLocalDB } from '../component/utils/localDB';
import { addWishListToLocalDB, getAllWishListFromLocalDB } from '../component/utils/localWDB';

export const BookContext = createContext();

const BookProvider = ({ children }) => {
// handle read
  const [storedBooks, setStoredBooks] = useState(() => getAllReadListFromLocalDB());
  const handleMarksRead = (currentBook) => {
    console.log(currentBook);
    addReadListToLocalDB(currentBook);


    const isExistBook = storedBooks.find(
      book => book.bookId === currentBook.bookId
    );

    if (isExistBook) {
      toast.error("Already exists");
    } else {
      const updatedBooks = [...storedBooks, currentBook];
      setStoredBooks(updatedBooks);
      addReadListToLocalDB(currentBook);
      toast.success(`${currentBook.bookName} has been added to the list.`);
    }
     
    

  }

  // handle wishlist
  const [wishlist, setWishlist] = useState(() => getAllWishListFromLocalDB());
  const handleWishlist = (currentBook) => {
    console.log(currentBook);
    const isExistInRead = storedBooks.find(book => book.bookId === currentBook.bookId);
    if (isExistInRead) {
      toast.error(`${currentBook.bookName} is already in the read list.`);
      return;
    }

    const isExistBook = wishlist.find(book => book.bookId === currentBook.bookId)
    if (isExistBook) {
      toast.error(`${currentBook.bookName} is already in the list.`);
    }
    else {
      const updatedBooks = [...wishlist, currentBook];
      setWishlist(updatedBooks);
      addWishListToLocalDB(currentBook)
      toast.success(`${currentBook.bookName} has been added to the wish list.`);
    }

  }
   const data = {
    storedBooks,
    setStoredBooks,
    handleMarksRead,
    wishlist,
    setWishlist,
    handleWishlist
  };
  return <BookContext.Provider value={data}>
    {children}
  </BookContext.Provider>
};

export default BookProvider;