// import { useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
import BookList from './components/booklists/BookList'
import BookDetails from './components/bookdetails/BookDetails'

function App() {
  // const [count, setCount] = useState(0)
  return (
    <>
    <Routes>
      <Route path='/booklist' element={<BookList author='stephen king'></BookList>}></Route>
      <Route path='/book/works/:olid' element={<BookDetails/>}></Route>
    </Routes>
    </>
  )
}

export default App
