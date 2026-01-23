import { useNavigate } from "react-router-dom";
import { useProduct } from "../Context/ProductContextProvider"
import { useState } from "react";


const AddProduct = () => {

    const {addProducts}= useProduct();
    const navigate= useNavigate();

    const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [rating, setRating] = useState<number>(0);
  const [thumbnail, setThumbnail] = useState("");
  const [error, setError]= useState("");
  // const [loading, setLoading]= useState(false);

  const handleAdd = () => {

    if(!title|| !price|| !rating|| !thumbnail){
        setError("Please fill the data")
        return;
    }

    setError('');

    

    addProducts({
      title,
      price,
      rating,
      thumbnail,
    });

    
        setTitle('')
        setThumbnail('')
        setPrice(0)
        setRating(0)

    // go back to product list
    navigate("/");
  };


  return (
    // <div>
    //     <div className="min-h-screen flex justify-center items-center bg-gray-200 ">
    //   <div className="bg-white p-6 rounded-lg  w-full max-w-md shadow-[0_8px_20px_rgb(69_1_69)]">
    //     <h2 className="text-xl font-bold mb-4">Add Product</h2>

    //      {error && (
    //       <p className="mb-3 text-red-500 font-medium">{error}</p>
    //     )}

    //     <input
    //       className="w-full border p-2 mb-3"
    //       placeholder="Title"
    //       value={title}
    //       onChange={(e) => setTitle(e.target.value)}
    //       required
    //     />

    //     <input
    //       type="number"
    //       className="w-full border p-2 mb-3"
    //       placeholder="Price"
    //       value={price}
    //       onChange={(e) => setPrice(Number(e.target.value))}
    //       required
    //     />

    //     <input
    //       type="number"
    //       className="w-full border p-2 mb-3"
    //       placeholder="Rating"
    //       value={rating}
    //       onChange={(e) => setRating(Number(e.target.value))}
    //       required
    //     />

    //     <input
    //       className="w-full border p-2 mb-4"
    //       placeholder="Image URL"
    //       value={thumbnail}
    //       onChange={(e) => setThumbnail(e.target.value)}
    //       required
    //     />

    //     <button
    //       onClick={handleAdd}
    //       className="w-full bg-blue-600 text-white py-2 rounded"
    //     >
    //       Add Product
    //     </button>
    //   </div>
    // </div>

    // </div>


      
    <div className="min-h-screen  from-blue-100 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add New Product
        </h2>

        {error && (
          <p className="text-red-500 font-semibold mb-4 text-center">{error}</p>
        )}

        {/* Input Fields */}
        <div className="space-y-5">
          {/* Title */}
          <div className="relative">
            <input
              type="text"
              id="title"
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder=" "
            />
            <label
              htmlFor="title"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-indigo-600 peer-focus:text-sm font-medium"
            >
              Product Title
            </label>
          </div>

          {/* Price */}
          <div className="relative">
            <input
              type="number"
              id="price"
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              placeholder=" "
            />
            <label
              htmlFor="price"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-indigo-600 peer-focus:text-sm font-medium"
            >
              Price (Rs)
            </label>
          </div>

          {/* Rating */}
          <div className="relative">
            <input
              type="number"
              id="rating"
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              placeholder=" "
            />
            <label
              htmlFor="rating"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-indigo-600 peer-focus:text-sm font-medium"
            >
              Rating
            </label>
          </div>

          {/* Thumbnail */}
          <div className="relative">
            <input
              type="text"
              id="thumbnail"
              className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder=" "
            />
            <label
              htmlFor="thumbnail"
              className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-indigo-600 peer-focus:text-sm font-medium"
            >
              Image URL
            </label>
          </div>
        </div>

        {/* Live Preview */}
        {thumbnail && (
          <div className="my-5">
            <p className="text-gray-600 font-medium mb-2">Preview:</p>
            <img
              src={thumbnail}
              alt="Preview"
              className="w-full h-48 object-cover rounded-xl shadow-md border border-gray-200"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleAdd}
          className={`border w-full py-3 mt-4 rounded-xl text-blue-500 font-bold text-lg transition-all hover:bg-gray-500 `}
          
        >
          Add Product
        </button>
      </div>
    </div>
  )
}

export default AddProduct