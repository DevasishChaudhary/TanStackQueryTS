import { useQuery } from "@tanstack/react-query"
import axios from "axios"

type Product={
    id:number;
    title: string;
}

const fetchData= async (): Promise<Product[]>=>{
    const res= await axios.get<{products:Product[]}>('https://dummyjson.com/products');
    return res.data.products;
}

const BasicFetch = () => {
    const {isLoading, error, data}= useQuery({
        queryKey:['products'],
        queryFn: fetchData,
    })

    if(isLoading) return <p>Loading.....</p>

    if(error) return <p>Error Occured</p>

  return (
    <div>
        {data?.map((p:Product)=>(
            <li key={p.id}>
                <p>{p.title}</p>
            </li>
        ))}

    </div>
  )
}

export default BasicFetch