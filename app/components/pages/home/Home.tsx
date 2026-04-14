import logo from "@/assets/logo114x114.svg";
import ProductsRecommendedForYou from "./ProductsRecommendedForYou";
import ProductsForYou from "./ProductsForYou";
import TextInput from "@/components/widgets/TextInput";
import { HiSearch } from "react-icons/hi";
import Heading from "./Heading";


export default function Home() {
    const handleSearch = () => {

    }

    return (
        <div className="py-2 flex flex-col gap-2">
            <Heading />
            <form onSubmit={handleSearch}>
                <TextInput
                    type="text"
                    placeholder="Search..."
                    startAttachment={<HiSearch />}
                />
            </form>
            <ProductsRecommendedForYou />
            <ProductsForYou />
        </div>
    );
}