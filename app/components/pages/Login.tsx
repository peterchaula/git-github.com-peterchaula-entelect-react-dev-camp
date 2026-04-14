import { Button } from "flowbite-react";
import logo from '@/assets/logo114x114.svg';
import { Link } from "react-router";

export default function Login() {
    return <main className="flex-1 grid grid-cols-12 px-2">
        <div className="col-span-full md:col-span-6 md:col-start-4 flex flex-col items-center">
            <div className="flex flex-1 flex-col justify-center items-center">
                <img src={logo} alt="InsureTechGuard Logo"/>
                <h1 className="mt-2">InsureTechGuard</h1>
            </div>
            <div className="flex flex-col items-center w-full">
                <Button className="w-full rounded-full">Login</Button>
                <p>
                    Don't have an account? <Link to={"/register"}>Sign up</Link>
                </p>
                <Link to={"/home"} className="mt-4">Continue as guest</Link>
            </div>
        </div>
    </main>
}