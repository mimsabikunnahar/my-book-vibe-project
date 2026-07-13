import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./../component/layout/MainLayout";

import HomePage from "./../component/pages/homepage/HomePage";
import Books from "./../component/pages/books/Books";
import BookDetails from "../component/pages/BookDetails";
import ConeStyleChart from "../component/pagesOfBooks/ConeStyleChart";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "/books",
        element: <Books />
      },
      {
        path: "/bookDetails/:id",
        Component: BookDetails,
        loader: () => fetch('/booksData.json')
      },
      {
        path: "/charts",
        element: <ConeStyleChart/>
      }
    ]
  },
]);
