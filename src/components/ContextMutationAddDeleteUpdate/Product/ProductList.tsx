// import { useState } from "react";
import { useProduct } from "../Context/ProductContextProvider"
import { Link, useLocation, useNavigate } from "react-router-dom";
// import Img1 from '../../../assets/img/img2.png'
// import Img2 from '../../../assets/img/img3.png'


const ProductList = () => {

    // const {products, isLoading, page, totalPages, nextPage, prevPage, addProducts, deleteProducts}= useProduct();
    const {products, isLoading, page, totalPages, nextPage, prevPage, deleteProducts}= useProduct();
    // const [title, setTitle]= useState("");
    // const [price, setPrice]= useState<number>(0);
    // const [rating, setRating]= useState<number>(0);
    // const [thumbnail, setThumbnail]= useState("");

    const location= useLocation()
    if(location.pathname==='/add-product'){
      return null;
    }

    const navigate= useNavigate();

    // const addProductHandler= ()=>{
    //     addProducts({title, thumbnail:thumbnail||'img', price, rating});
    //     setTitle('')
    //     setThumbnail('')
    //     setPrice(0)
    //     setRating(0)
    // }

    if(isLoading) return <p>Loading....</p>

  return (
    // <div>
    //     <h2>Product Page {page}</h2>

    //     <div>

    //         Title:<input type="text" onChange={(e)=>setTitle(e.target.value)} value={title} />

    //         Price:<input type="number" onChange={(e)=>setPrice(Number(e.target.value))} value={price} />

    //         Rating:<input type="number" onChange={(e)=>setRating(Number(e.target.value))} value={rating} />

    //         <button onClick={()=>addProducts({title, thumbnail:'img', price, rating})}>Add Product</button>

    //         {products?.map((product)=>(
    //             <div key={product.id}>
    //                 <img src={product.thumbnail} alt={product.title} />
    //                 <p>{product.title}</p>
    //                 <p>Price: {product.price}</p>
    //                 <p>Rate: {product.rating}</p>

    //                 <button onClick={()=>deleteProducts(product.id)}>Delete</button>

    //             </div>            
    //         ))}
    //     </div>

    //     <div>
    //         <button onClick={nextPage} disabled={page===1}>Prev</button>
    //         <button onClick={prevPage} disabled={page===totalPages}>Next</button>

    //     </div>
    // </div>

    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Products - Page {page}
      </h2>

      {/* Add Product Form */}
      {/* <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4">Add New Product</h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            // onChange={titleHandler}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Img URL</label>
            <input 
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={thumbnail}
            onChange={(e)=>setThumbnail(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Rating</label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
          </div>

          <div>
            <button
            //   onClick={() => addProducts({ title, thumbnail:thumbnail || 'img', price, rating })}
            onClick={addProductHandler}
              
              className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Add Product
            </button>
          </div>
        </div>
      </div> */}

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg  overflow-hidden hover:shadow-xl transition relative shadow-[0_8px_20px_rgb(69_1_69)]"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{product.title}</h3>
              <p className="text-gray-700 mb-1">Price: Rs {product.price}</p>
              <p className="text-yellow-500 font-medium">⭐ {product.rating}</p>

              <button
                onClick={() => deleteProducts(product.id)}
                className="mt-3 w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>            
            </div>            
          </div>        
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={prevPage}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 hover:bg-gray-400 transition"
        >
          Prev
        </button>

        {/* Page Info */}
  <span className="text-sm font-semibold text-gray-600">
    Page 
    <span className="text-gray-900">{page}</span>
    {totalPages !== 0 && (
      <>
        {" "}
        / <span className="text-gray-900">{totalPages}</span>
      </>
    )}

  </span>
        <button
          onClick={nextPage}
          disabled={page === totalPages}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 hover:bg-gray-400 transition"
        >
          Next
        </button>
      </div>
      {/* ➕ Floating Add Button */}
     <Link to='/add-product'> <button
        onClick={() => navigate("/add-product")}
        className="fixed bottom-8 right-8 h-14 w-14 rounded-full bg-blue-600 text-white text-3xl shadow-lg hover:bg-blue-700"
      >
        +
        </button>
        </Link>
    </div>

  )
}

export default ProductList