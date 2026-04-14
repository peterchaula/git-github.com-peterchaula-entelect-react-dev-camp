import TextInput from "@/components/widgets/TextInput";
import Heading from "./Heading";
import ProductsDiscover from "./ProductsDiscover";
import ProductsOnOffer from "./ProductsOnOffer";

export default function HomeGuest() {
    return (
        <div className="py-2 flex flex-col gap-2">
            <Heading />
            <ProductsOnOffer />
            <ProductsDiscover />
        </div>
    )
}