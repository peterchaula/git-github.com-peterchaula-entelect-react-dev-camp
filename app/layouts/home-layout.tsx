import BottomBar from "@/components/widgets/BottomBar";
import { Outlet } from "react-router";

export default function HomeLayout() {
    return <div className="flex flex-col min-h-screen">
        <header>
        </header>
        <main className="flex-1 overflow-y-auto pb-16 grid grid-cols-12 w-full">
            <div className="col-span-12 md:col-span-6 relative md:col-start-4 px-3">
                <Outlet />
                <BottomBar />
            </div>
        </main>
    </div>
}