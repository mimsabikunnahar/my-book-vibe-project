import React, { useContext, useEffect, useState } from 'react';
import BookCard from '../ui/BookCard';
import { BookContext } from '../../context/BookProvider';
import { BrushCleaning } from 'lucide-react';

const ReadList = ({ sortingType  }) => {
  const { storedBooks  } = useContext(BookContext);
  console.log(storedBooks);

  const [filteredReadList, setFilteredReadList] = useState(storedBooks);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "pages") {
        const sortedData = [...storedBooks].sort((a, b) => a.totalPages - b.totalPages);
        console.log(sortedData);
        setFilteredReadList(sortedData);
      }
      else if (sortingType === "rating") {
        const sortedData = [...storedBooks].sort((a, b) => a.rating - b.rating);
        console.log(sortedData);
        setFilteredReadList(sortedData);
      }
    }
  }, [sortingType, storedBooks]);





  if (filteredReadList.length === 0) {
    return (
      <div className='h-[50vh] items-center flex flex-col justify-center text-center'>
        <BrushCleaning className='w-12 h-12 text-gray-300' /> <br />
        <h2 className='font-bold text-2xl text-gray-500'>Your Read List is empty</h2>
      </div>
    )
  }
  return (
    <div>
      
      <div className='grid md:grid-cols-3 grid-cols-1 gap-5'>
        {
          filteredReadList.map((book, index) => (
            <BookCard key={index} book={book} />
          ))}
    </div>
  
    </div>
  );
};

export default ReadList;