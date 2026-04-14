import type { Product } from "@/types/product";
import { useMemo } from "react";
import Skeleton from "react-loading-skeleton";

export default function ProductCard({ product }: { product: Product }) {
    const priceText = `from R${product.price} p/m`

    return (
        <div className="px-2.5 py-2 rounded-2xl ring ring-gray-200">
            <img src={product.imageUrl || 'https://placehold.co/400x400'} className="w-full h-auto rounded-2xl" />
            <h6 className="font-bold text-sm mt-1.5">{product.name}</h6>
            <p className="text-gray-300 text-xs">{priceText}</p>
        </div>
    )
}

export function ProductCardSkeleton() {
    return (
        <div className="px-2.5 py-2 rounded-2xl ring ring-gray-200">
            <Skeleton className="w-max rounded-3xl" borderRadius={'var(--radius-3xl)'} height={150} />
            <Skeleton />
            <Skeleton />
        </div>
    )
}