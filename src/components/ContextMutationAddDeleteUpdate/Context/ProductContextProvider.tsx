import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { createContext, useContext, useState, type ReactNode } from "react"

type Product= {
    id:number;
    title:string;
    thumbnail:string;
    price:number;
    rating: number;
}

type ProductResponse={
    products: Product[];
    page: number;
    skip: number;
    total: number;
}

type ProductContextType={
    products?: Product[];
    page:number;
    totalPages: number;
    isLoading:boolean;
    nextPage: ()=> void;
    prevPage: ()=> void;
    addProducts: (product:Omit<Product, 'id'>) =>void;  
    deleteProducts: (id:number)=>void;
}

type ProductProviderProps={
    children: ReactNode;
}

const limit= 8;

export const ProductContext= createContext<ProductContextType | null>(null);

const fetchProducts= async(page:number): Promise<ProductResponse>=>{
    const skip= (page-1)* limit;
    const res= await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    return res.data;
}

const addProducts= async(product:Omit<Product, 'id'>): Promise<Product>=>{
    const res= await axios.post(`https://dummyjson.com/products/add`, product);
    return res.data;
}

const deleteProducts= async(id:number): Promise<number>=>{
    await axios.delete(`https://dummyjson.com/products/${id}` )
    return id;
    
}

const ProductContextProvider = ({children}:ProductProviderProps) => {

    const [page, setPage]= useState(1);

    const {isLoading, data}= useQuery({
        queryKey:['products', page],
        queryFn: async()=> await fetchProducts(page),
        placeholderData: keepPreviousData,
    })

    const totalPages= Math.ceil((data?.total ?? 0)/ limit);

    const queryClient= useQueryClient();

    const addMutation= useMutation({
        mutationFn: addProducts,
        onSuccess: (newProduct)=>{
            queryClient.setQueryData<ProductResponse>(['products', page],
                (old)=>{
                if (!old) return old;

                return {
                    ...old, 
                    products: [newProduct, ...old.products],
                    total: old.total + 1,
                };
            },
          )   
        }
    })

    const nextPage= ()=>{
        setPage((page)=>(Math.min(page+1, totalPages)));
    }

    const prevPage= ()=>{
        setPage((page)=>(Math.max(page-1, 1)));
    }

    const deleteMutation= useMutation({
        mutationFn: deleteProducts,
        onSuccess: (deletedId)=>{
            queryClient.setQueryData<ProductResponse>(['products', page],
                (old)=>{
                    if(!old) return old;

                    return{
                        ...old,
                        products:old.products.filter((product)=>product.id !== deletedId),
                        total:old.total-1,

                    };
                },
            )
        }
    })

  return (
    <div>
        <ProductContext.Provider value={{
            products: data?.products,
            isLoading,
            page,
            totalPages, 
            nextPage, 
            prevPage, 
            addProducts: addMutation.mutate, 
            deleteProducts: deleteMutation.mutate,  
            }}>
            {children}
        </ProductContext.Provider>

    </div>
  )
}

export const useProduct= ()=>{
    const context= useContext(ProductContext);
    if(!context){
        throw new Error("useProducts must be used inside the ProductContextProvider")
    }
    return context;
}

export default ProductContextProvider;


