import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react";

type Product={
    id: number;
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

const fetchProduct= async (page:number) :Promise<ProductResponse> =>{
    const skip= (page-1)* limit;
    const res= await axios.get<ProductResponse>(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    return res.data;
}

const deleteProduct= async (id:number): Promise<number> =>{
    await axios.delete(`https://dummyjson.com/products/${id}`);
    return id;
}

const MutationDelete = () => {

    const [page, setPage]= useState(1);

    const {isLoading, error, data}= useQuery({
        queryKey:['products',page],
        queryFn:async()=> await fetchProduct(page),
        placeholderData: keepPreviousData,
    })

    const queryClient= useQueryClient();

    const deleteMutation= useMutation({
        mutationFn: deleteProduct,
        onSuccess: (deletedId)=>{
            queryClient.setQueryData<ProductResponse>(['products', page],
                
                (old)=>{
                    if(!old) return old;

                    return{
                        ...old, 
                        products:old.products.filter((product)=>product.id !== deletedId),
                        total: old.total - 1,
                    }
                }   
            )
        }
    })

    if(isLoading) return <p>Loading...</p>

    if(error) return <p>Error</p>

    const totalPages= Math.ceil((data?.total ?? 0)/limit)


    function NextPage(){
        setPage((page)=>(Math.min(page+1, totalPages)));
    }

    function PrevPage(){
        setPage((page)=>(Math.max(page-1, 1)))
    }

  return (
    <div>
        <h1>Products</h1>
        <div className="grid grid-cols-4">
        {data?.products.map((product:Product)=>(
            <div key={product.id} className=" flex justify-center items-center flex-col">
                <img src={product.thumbnail} alt={product.title} />
                <h2>{product.title}</h2>
                <h2>Rs {product.price}</h2>
                <h2>{product.rating}</h2>
                 <button
      onClick={()=> deleteMutation.mutate(product.id)}
      disabled={isLoading}
      className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
    >
      {isLoading ? "Deleting..." : "Delete"}
    </button>
            </div>
        ))}
        </div>

        <div className="flex justify-center items-center text-2xl border">
       <button onClick={NextPage} disabled={page===totalPages} className="border bg-amber-500 px-5 mx-5">Next</button>
        <button onClick={PrevPage} disabled={page===1} className="border bg-amber-500 px-5 mx-5">Prev</button>
        </div>

        
    </div>
  )
}

export default MutationDelete