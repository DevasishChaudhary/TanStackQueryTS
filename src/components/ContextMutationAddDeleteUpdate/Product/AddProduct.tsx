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
    <div>
        <div className="min-h-screen flex justify-center items-center bg-gray-200 ">
      <div className="bg-white p-6 rounded-lg  w-full max-w-md shadow-[0_8px_20px_rgb(69_1_69)]">
        <h2 className="text-xl font-bold mb-4">Add Product</h2>

         {error && (
          <p className="mb-3 text-red-500 font-medium">{error}</p>
        )}

        <input
          className="w-full border p-2 mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          className="w-full border p-2 mb-3"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
        />

        <input
          type="number"
          className="w-full border p-2 mb-3"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          required
        />

        <input
          className="w-full border p-2 mb-4"
          placeholder="Image URL"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
          required
        />

        <button
          onClick={handleAdd}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Add Product
        </button>
      </div>
    </div>

    </div>
  )
}

export default AddProduct