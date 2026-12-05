import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

const inter=Inter({variable:"--font-inter",subsets:["latin"]});
export const metadata:Metadata={metadataBase:new URL("https://www.marketvibe1.com"),title:{default:"Dealer Studio AI | Vehicle marketing made simple",template:"%s | Dealer Studio AI"},description:"Create better vehicle listings, English and German adverts, social posts, short-video scripts and buyer replies from one vehicle brief.",alternates:{canonical:"/"},robots:{index:true,follow:true},openGraph:{title:"Dealer Studio AI",description:"A marketing toolkit for independent used-car dealers.",url:"https://www.marketvibe1.com",siteName:"Dealer Studio AI",type:"website",locale:"en_GB"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-GB" className={inter.variable+" h-full antialiased"}><body className="flex min-h-full flex-col"><CartProvider><Header/><div className="flex-1">{children}</div><Footer/></CartProvider><Analytics/></body></html>}
