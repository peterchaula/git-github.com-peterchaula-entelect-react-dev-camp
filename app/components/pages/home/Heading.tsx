import logo from "@/assets/logo114x114-borderless.svg";

export default function Heading() {
    return (
        <header className="flex justify-center items-center gap-1 text-sm border-b border-gray-200 py-3.5">
            <img src={logo} className="w-6 h-6" />
            <h1>InsureTech<strong>Guard</strong></h1>
        </header>
    );
}