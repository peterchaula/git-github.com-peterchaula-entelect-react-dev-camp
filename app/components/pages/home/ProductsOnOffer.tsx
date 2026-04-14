import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css";

function ProductCard() {
    return  (
        <div className="w-20 rounded-2xl ring ring-gray-200">

        </div>
    )
}

function ProductCardSkeleton() {
    return  (
        <div className="rounded-3xl">
            <Skeleton width={300} borderRadius={'var(--radius-3xl)'} height={200}/>
        </div>
    )
}

function ProductList() {
    return (
        <div className="overflow-x-auto no-scrollbar">
            <div className="flex gap-3 w-max">

            </div>
        </div>
    )
}


function ProductsListSkeleton() {
    return (
        <div className="overflow-x-auto no-scrollbar">
            <div className="flex gap-3 w-max">
                {new Array(10).fill(null).map(item => Math.random()).map(item => (<ProductCardSkeleton key={`product-card-skeleton-${item}`}/>))}
            </div>
        </div>
    )
}

export default function ProductsOnOffer() {
    return (
        <div className="rounded-4xl">
            <ProductsListSkeleton />
        </div>
    )
}