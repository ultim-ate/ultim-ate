import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Intro } from "@/components/intro"
import { Destinations } from "@/components/destinations"
import { Experiences } from "@/components/experiences"
import { Featured } from "@/components/featured"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { "ro-RO": "/", "x-default": "/" },
  },
  openGraph: { url: "/" },
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Intro />
      <Destinations />
      <Experiences />
      <Featured />
    </main>
  )
}
