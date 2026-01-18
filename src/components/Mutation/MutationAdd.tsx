import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react";

type Product= {
    id: number;
    title: string;
    thumbnail: string;
    price: number;
    rating: number;
}

type ProductResponse={
    products: Product[];
    limit: number;
    skip: number;
    total: number;
}

type ProductAddResponse={
    title: string;
    price: number;
}

const limit=40;

const addProduct= async (newProduct:ProductAddResponse):Promise<Product>=>{
    const res= await axios.post('https://dummyjson.com/products/add', newProduct);
    return res.data;

}


const fetchProduct= async (page:number): Promise<ProductResponse>=>{
    const skip= (page-1)* limit;
    const res= await axios.get<ProductResponse>(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    return res.data;
}


const MutationAdd = () => {

    const [page, setPage]= useState(1);

    const {isLoading, error, data}= useQuery({
        queryKey:['products',page],
        queryFn: async ()=> await fetchProduct(page),
        placeholderData: keepPreviousData,
    });
    
    const queryClient= useQueryClient();

    const mutation= useMutation({
        mutationFn: addProduct,

        onSuccess: (newProduct)=>{
            // queryClient.invalidateQueries({queryKey:['products', page]},

            queryClient.setQueryData<ProductResponse>(['products', page],

                (old)=>{
                    if(!old) return old;

                    return {
          ...old,
          products: [...old.products, newProduct ],
          total: old.total + 1,
        };
                }
            )            
        }
    })

    const totalPages= Math.ceil((data?.total ?? 0)/limit);

    if(isLoading) return <p>Loading....</p>

    if(error) return <p>Error Occured</p>

    const nextPage= ()=>{
        setPage((page)=>(Math.min(page+1, totalPages)));
        
        console.log("Next clicked")
                
    }

    const prevPage= ()=>{
        setPage((page)=>(Math.max(page-1, 1)));
    }

     const handleSubmit = () => {
    mutation.mutate({ title: 'New Product', price: 100 });
  };


  return (
    <div className="flex justify-center items-center flex-col">
        <h1>Products</h1>
        <div className="grid grid-cols-4">
        {data?.products.map((product:Product)=>(
            <div key={product.id} className=" flex justify-center items-center flex-col">
                <img src={product.thumbnail} alt={product.title} />
                <h2>{product.title}</h2>
                <h2>Rs {product.price}</h2>
                <h2>{product.rating}</h2>
            </div>
        ))}
        </div>

        <button onClick={prevPage} disabled={page===1}>Prev</button>
        <button onClick={nextPage} disabled={page===totalPages}>Next</button>
            <div>
      <button onClick={handleSubmit}>
        {isLoading ? 'Adding...' : 'Add Product'}
      </button>

      {mutation.isError && <p>Error adding product</p>}
      {mutation.isSuccess && <p>Product added successfully!</p>}
    </div>



    </div>
  )
}

export default MutationAdd