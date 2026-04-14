import ProductCard, { ProductCardSkeleton } from "@/components/widgets/ProductCard";
import { useDiscoverProducts } from "@/hooks/product";
import type { Product } from "@/types/product";
import { useEffect, useState } from "react"

interface PillNavItem {
    title: string
    active: boolean
}

function PillNav({ items, onItemClick }: { items: PillNavItem[], onItemClick: (item: PillNavItem) => void }) {
    return (
        <div className="overflow-x-auto no-scrollbar">
            <div className="flex gap-3 w-max">
                {items.map(item => (
                    <a href="#" className={`rounded-full px-4 py-1.5 ${item.active ? 'bg-blue-700 text-white' : 'bg-gray-100'} text-gray-800 dark:bg-gray-800 dark:text-gray-200`}
                        onClick={() => onItemClick(item)}
                        key={`pill-nav-item-${item.title}`}>{item.title}</a>
                ))}
            </div>
        </div>
    )
}

function ProductList({ products }: { products: Product[] }) {
    return (
        <div className="grid grid-cols-2 gap-2">
            {products.map(product => (<ProductCard product={product} key={`product-card-${product.id}`} />))}
        </div>
    )
}

function ProductListSkeleton() {
    return (
        <div className="grid grid-cols-2 gap-2">
            {
                new Array(20).fill(null).map(item => Math.random()).map(item => (<ProductCardSkeleton key={`product-card-skeleton-${item}`}/>))
            }
        </div>
    )
}

const PRODUCT_CATEGORIES = [
    'All',
    'Insurance',
    'Investments',
    'Accounts',
];

export default function ProductsDiscover() {
    const [currentCategory, setCurrentCategory] = useState('All')
    const { products, getProducts, loading } = useDiscoverProducts()

    const handleItemClick = (item: PillNavItem) => {
        setCurrentCategory(item.title)
    }

    useEffect(() => {
        getProducts()
    }, [null])

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Discover</h1>
            <PillNav
                items={PRODUCT_CATEGORIES.map(category => ({ title: category, active: category === currentCategory }))}
                onItemClick={handleItemClick}
            />
            {loading
                ? <ProductListSkeleton />
                : <ProductList products={products} />
            }
        </div>
    )
}