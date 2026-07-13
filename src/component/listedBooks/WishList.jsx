import React, { useContext, useEffect, useState } from 'react';
import { BookContext } from '../../context/BookProvider';
import BookCard from '../ui/BookCard';
import { BrushCleaning } from 'lucide-react';

const WishList = ({ sortingType }) => {
  const { wishlist } = useContext(BookContext);
  console.log(wishlist);
  const [filteredWishList, setFilteredWishList] = useState(wishlist);
  
  useEffect(() => {
    let sortedData = [...wishlist];

    if (sortingType === "pages") {
      sortedData.sort((a, b) => a.totalPages - b.totalPages);
    } else if (sortingType === "rating") {
      sortedData.sort((a, b) => a.rating - b.rating);
    }

    setFilteredWishList(sortedData);
  }, [sortingType, wishlist]);
  
  if (filteredWishList.length === 0) {
    return (
      <div className='h-[50vh] items-center flex flex-col justify-center text-center'>
        <BrushCleaning className='w-12 h-12 text-gray-300'/> <br />
        <h2 className='font-bold text-2xl text-gray-500'>Your wishlist is empty</h2>
      </div>
 )
  }

  return (
    <div>
   <div className='grid md:grid-cols-3 grid-cols-1 gap-5'>
          {
          filteredWishList.map((book, index) => (
              <BookCard key={index} book={book} />
            ))}
        </div>
      
    </div>
  );
};

export default WishList;