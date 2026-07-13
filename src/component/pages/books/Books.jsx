import React, { useContext, useState } from 'react';
import { BookContext } from '../../../context/BookProvider';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from '../../listedBooks/ReadList';
import WishList from '../../listedBooks/WishList';

const Books = () => {
  const { storedBooks, wishlist } = useContext(BookContext);
  // console.log(storedBooks, wishlist);
  const [sortingType, setSortingType] = useState("");
  // console.log(setSortingType, 'setSorting');
  return (
    <div className=' container mx-auto my-5'>
      <h1 className='text-4xl font-bold  rounded-2xl text-center my-1'>Books</h1>
      <div className='flex justify-center my-3'>
        <div className="dropdown dropdown-bottom dropdown-end">
          <div tabIndex={0} role="button" className="btn m-1">Sort By⬇️</div>
          <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li onClick={()=> setSortingType('pages')}>
              <a>Pages</a></li>
            <li onClick={() => setSortingType('rating')}>
              <a>Ratings</a></li>
          </ul>
        </div>
     </div>
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <ReadList sortingType={sortingType} />
        </TabPanel>
        <TabPanel>
          <WishList sortingType={sortingType} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;