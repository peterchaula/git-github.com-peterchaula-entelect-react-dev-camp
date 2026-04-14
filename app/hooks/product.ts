import { type ProductsResponse, type Product } from "@/types/product";
import axios from "@/utils/axios";
import { AxiosError } from "axios";
import { useState } from "react"


export const useDiscoverProducts = () => {

    const [loading, setLoading] = useState<boolean>(false);
    const [products, setProducts] = useState<Product[]>([])
    const [error, setError] = useState<null|AxiosError>(null)
    const getProducts = () => {
        setLoading(true)
        axios.get<ProductsResponse>('/v1/products')
            .catch(err => {
                setError(err)
            })
            .then(res => {
                setProducts(res!!.data)
            })
            .finally(() => {
                setLoading(false)
            })
    }


    return {
        products,
        getProducts,
        loading,
        error
    }
}