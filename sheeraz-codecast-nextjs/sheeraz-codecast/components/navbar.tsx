"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links=[["Home","/"],["About","/about"],["Services","/services"],["Projects","/projects"],["Contact","/contact"]];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b16]/75 backdrop-blur-xl">
  <div className="container flex h-[76px] items-center justify-between">
   <Link href="/" className="flex items-center gap-3" onClick={()=>setOpen(false)}>
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-cyan-300 text-sm font-black text-[#090b16]">SC</span>
    <span className="font-bold tracking-tight">Sheeraz&apos;s <span className="text-violet-300">CodeCast</span></span>
   </Link>
   <nav className="hidden items-center gap-8 md:flex">{links.map(([n,p])=><Link key={p} href={p} className="nav-link">{n}</Link>)}</nav>
   <Link href="/contact" className="btn btn-primary hidden !px-5 !py-3 md:inline-flex">Let&apos;s talk <ArrowUpRight size={16}/></Link>
   <button aria-label="Toggle menu" className="md:hidden" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="container flex flex-col gap-5 border-t border-white/10 py-6 md:hidden">{links.map(([n,p])=><Link key={p} href={p} className="nav-link text-base" onClick={()=>setOpen(false)}>{n}</Link>)}</nav>}
 </header>
}
