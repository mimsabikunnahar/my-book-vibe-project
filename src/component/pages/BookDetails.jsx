import React, { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { BookContext } from '../../context/BookProvider';

const BookDetails = () => {

  const {id} = useParams();
  // console.log(id, 'id');
  const books = useLoaderData();
  // console.log(books);
  const expectedBook = books.find((book) => book.bookId == id);
  // console.log(expectedBook);

  const { handleMarksRead, handleWishlist } = useContext(BookContext);
  

  return (
    <div className="card grid grid-cols-2 bg-base-100 shadow-sm my-5 justify-start p-11">
      <figure>
        <img
          className="h-200 w-700 rounded-2xl"
          src={expectedBook.image}
          alt={expectedBook.bookName} />
      </figure>
      <div className="card-body ">
        <h2 className="card-title text-4xl">{expectedBook.bookName}</h2>
        <p className='text-gray-600 font-bold'>By: {expectedBook.author}</p>
        <div className='divider'></div>
        <h3 className='text-gray-600 font-bold'>{expectedBook.category}</h3>
        <div className='divider'></div>
        <p><b>Review:</b> <span className='text-gray-600'>{expectedBook.review}</span></p>
        <div className=' flex items-center gap-3'>
          <b>Tag</b>
          {
            expectedBook.tags.map((tag, index) => {
              return <div className="badge badge-soft badge-success font-bold" key={index}>{tag}</div>

              
            })
          }
        </div>
        <div className='divider'></div>
        <div>
          <div className='flex justify-between gap-2 item-center'>
            <span className='text-gray-600'>Number of Pages:</span>
            <p><b>{expectedBook.totalPages}</b></p>
          </div>
          <div className='flex justify-between gap-2 item-center'>
            <span className='text-gray-600'>Publisher: </span>
            <p><b>{expectedBook.publisher}</b></p>
          </div>
          <div className='flex justify-between gap-2 item-center'>
            <span className='text-gray-600'>Year of Publishing:</span>
            <p><b>{expectedBook.yearOfPublishing}</b></p>
          </div>
         
          <div className='flex justify-between gap-2 item-center'>
            <span className='text-gray-600'>Rating:</span>
            <p><b>{expectedBook.rating}</b></p>
         </div>
        </div>
        <div className="card-actions justify-start">
          <button onClick={()=>handleMarksRead(expectedBook)}
            className="btn font-bold">Mark as Read</button>
          <button onClick={() =>handleWishlist(expectedBook)}
            className="btn bg-[#50B1C9] text-white">Add to Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;