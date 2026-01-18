

import { Route, Routes } from 'react-router-dom'
import './App.css'
import ProductList from './components/ContextMutationAddDeleteUpdate/Product/ProductList'
import AddProduct from './components/ContextMutationAddDeleteUpdate/Product/AddProduct'
// import MutataionUpdate from './components/Mutation/MutataionUpdate'
// import MutationDelete from './components/Mutation/MutationDelete'
// import MutationAdd from './components/Mutation/MutationAdd'
// import BasicFetch from './components/BasicFetch'
// import PaginationTanstackQuery from './components/PaginationTanstackQuery'

function App() {


  return (
    <>
      {/* <BasicFetch/> */}
      {/* <PaginationTanstackQuery/> */}
      {/* <MutationAdd/> */}
      {/* <MutationDelete/> */}
      {/* <MutataionUpdate/> */}

      <Routes>
        <Route path='/' element={<ProductList/>}/>
        <Route path='/add-product' element={<AddProduct/>}/>

      </Routes>

      {/* // <ProductList/> */}
    </>
  )
}

export default App
