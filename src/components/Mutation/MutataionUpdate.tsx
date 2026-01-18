import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react";

type Product= {
    id:number;
    title: string;
    thumbnail: string;
    price: number;
    rating: number;
}

type ProductResponse={
    products: Product[];
    total:number;
    skip: number;
    limit: number;
}

const limit= 10;

const fetchProduct= async (page:number): Promise<ProductResponse>=>{
    const skip= (page-1) *limit;
    const res= await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    return res.data;
}

const updateProduct= async (product:Product): Promise<Product>=>{
    const res= await axios.put(`https://dummyjson.com/products/${product.id}`, product);
    return res.data;
}

const MutataionUpdate = () => {

    const [page, setPage]= useState(1);
    const [editId, setEditId]= useState<number|null>();
    const [newTitle, setNewTitle]= useState('');

    const {isLoading, error, data}= useQuery({
        queryKey:['products',page], 
        queryFn:async()=> await fetchProduct(page),
        placeholderData: keepPreviousData,
    })

    const queryClient= useQueryClient();

    const updateMutation= useMutation({
        mutationFn: updateProduct,
        onSuccess: (updatedProduct)=>{
            queryClient.setQueryData(['products', page],
                (old:ProductResponse| undefined)=>{
                    if(!old) return;

                  return {
                    ...old,
                    products:old.products.map((product:Product)=> product.id===updatedProduct.id? updatedProduct: product)
                  }
                }
            )
        }
    })

    if(isLoading) return <p>Loading</p>

    if(error) return <p>Error Message</p>

    const totalPages= Math.ceil((data?.total ?? 0)/limit);

    function prevPage(){
        setPage((page)=>(Math.max(page-1,1)))
    }

    function nextPage(){
        setPage((page)=>(Math.min(page+1, totalPages)))
    }

    function handleEdit(product:Product){
        setEditId(product.id);
        setNewTitle(product.title)
    }

    function updateHandler(product:Product){
        if(editId!=null){
            const productToUpdate= data?.products.find((product)=>product.id===editId);
            
            if(productToUpdate){
                updateMutation.mutate({...productToUpdate, title:product.title})              
            }
        }
    }

  return (
    <div>
        <h1>Products</h1>
        <div className="grid grid-cols-4">
        {data?.products.map((product:Product)=>(
            <div key={product.id} className=" flex justify-center items-center flex-col">
                <img src={product.thumbnail} alt={product.title} />
                {/* <h2>{product.title}</h2>
                <h2>Rs {product.price}</h2>
                <h2>{product.rating}</h2> */}
                {editId===product.id?(
                    <>
                    <input type="text" onChange={(e)=>setNewTitle(e.target.value)} value={newTitle} />
                      <button onClick={()=> updateHandler(product)} disabled={isLoading} className="border border-black bg-green-600" >
                    {isLoading? 'updating...': 'update Product'}
                </button>

                    </>
                ):
                (
                    <>
                <h2>{product.title}</h2>
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-green-500 text-white px-2 py-1 mt-2"
                >
                  Edit Title
                </button>
                 <p>Rs {product.price}</p>
            <p>Rating: {product.rating}</p>
              </>
                )}

              
            </div>
        ))}
        </div>

        <div>
            <button onClick={prevPage} disabled={page===1}>Prev</button>
        <button onClick={nextPage} disabled={page===totalPages}>Next</button>
        </div>

    </div>
  )
}

export default MutataionUpdate