import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Infinite Horizontal Marquee" },
    { name: "description", content: "Infinite Marquee Animation Using GSAP!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
