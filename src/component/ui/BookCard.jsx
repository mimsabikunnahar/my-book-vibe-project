import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
const BookCard = ({book}) => {
 return (
   <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src={book.image}
          className='rounded-xl  h-64 my-5'
          alt={book.bookName} />
      </figure>
      <div className="card-body">
        <div className=' flex items-center gap-3'>
          {
            book.tags.map((tag, index) => {
              return 
                <div className="badge badge-soft badge-success" key={index}>{tag}</div>

              
            })
          }
        </div>

        <h3 className='text-3xl font-bold'>{book.bookName}</h3>
        <p className='font-bold'>By: {book.author}</p>
        <div className="card-actions justify-between border-gray-200 border-t-2 border-dashed">
          <div className="badge mt-3">{book.category}</div>
          <div className="badge mt-3 ">
            <span className='text-xl font-bold'>{book.rating}</span>  <Star className='text-xl' /></div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard; 