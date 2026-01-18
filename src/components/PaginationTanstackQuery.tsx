import { keepPreviousData, useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react";

type Product={
    id:number,
    title: string,
    thumbnail: string;
    price: number;
    rating: number;
}

type ProductResponse={
    products:Product[];
    total:number;
    // limit:number;
    // skip:number;
    limit:number;
    skip:number;
}

const limit=5;




const fetchProduct= async(page:number): Promise<ProductResponse>=>{
    const skip= (page-1) *limit;
    const res= await axios.get<ProductResponse>(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    // return {products:res.data.products,total:res.data.total};
    return res.data;
}

const PaginationTanstackQuery = () => {
    const [page, setPage]= useState(1);
    
const {isLoading, error, data}= useQuery<ProductResponse>({
    queryKey:['products',page],
    queryFn: async()=> await fetchProduct(page),
    placeholderData: keepPreviousData,
});

function prevPage(){
    setPage(page=>(Math.max(page-1,1)));
}

function nextPage(){
    setPage(page=>(Math.min(page+1, totalPages)));

}

if(isLoading) return <p>Loading....</p>

if(error) return <p>Error Occured</p>

const totalPages= Math.ceil((data?.total ?? 0)/ limit);


  return (
    <div>
        <div className="grid grid-col-5">
        {data?.products.map((product:Product)=>(
            <div key={product.id}>
                <img src={product.thumbnail} alt={product.title} />
                <h2>{product.title}</h2>
                <h2>{product.price}</h2>
                <h3>{product.rating}</h3>
            </div>
        ))}
        </div>
        
        <button onClick={prevPage} disabled={page===1}>Prev</button>
        <button onClick={nextPage} disabled={page===totalPages}>Next</button>
    </div>
  )
}

export default PaginationTanstackQuery