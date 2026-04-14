import Home from "@/components/pages/home/Home";
import GuestHome from "@/components/pages/home/GuestHome";
import type { Route } from "./+types/home";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product app" },
    { name: "description", content: "Welcome!" },
  ];
}

export default function HomePage() {
  const [isGuest, setIsGuest] = useState(true);

  return !isGuest 
  ?  <Home />
  : <GuestHome/>
}
