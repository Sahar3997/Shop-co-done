import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
 
} from "@/components/ui/navigation-menu";
import { Link } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
export default function Navbar() {
  const [selectedOption, setSelectedOption] = useState("Shop");
  const [showBanner, setShowBanner] = useState(true)



  return (
    <div className="">
   {showBanner&&(
       <div className="relative bg-black text-white text-center p-4">
      <p>
        Sign up and get 20% off to your first order.
        <span className="underline cursor-pointer">Sign Up Now</span>
      </p>
      
      <button
        onClick={() => setShowBanner(false)}
        className="absolute top-1 right-2 text-white font-bold mr-12"
      >
        ×
      </button>
    </div>
   )}

      <nav className="bg-white text-black px-14 py-3 flex items-center w-full justify-between px-20">
    
        <div className="flex items-center space-x-8">
          <img
            src="/assets/SHOP.CO.png"
            alt="Logo"
            className="w-[160px] h-[22px] object-contain"
          />

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                 <DropdownMenu>
                 <DropdownMenuTrigger asChild>
                   <button className="w-[90px] h-[48px] font-satoshi mr-4 rounded-lg bg-white text-black text-sm cursor-pointer flex items-center justify-center">
                      Shop
                       <ChevronDown className="  h-4 w-4 " />
                   </button>
                 </DropdownMenuTrigger>
                 <DropdownMenuContent className="w-[150px]">
                   <DropdownMenuItem >
                Sale
                   </DropdownMenuItem>
                   <DropdownMenuItem>
                    
                   </DropdownMenuItem>
                   <DropdownMenuItem>
                     Newest
                   </DropdownMenuItem>
                 </DropdownMenuContent>
               </DropdownMenu>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3  text-black hover:cursor-pointer  ">On Sale</NavigationMenuItem>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3 text-black hover:cursor-pointer">New Arrivals</NavigationMenuItem>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3 text-black hover:cursor-pointer">Brands</NavigationMenuItem>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* search */}
        <div className="relative w-[510px]">
          <input
            type="text"
            placeholder="Search..."
            className="rounded-full w-full bg-gray-200 px-3 py-1 pl-10 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>

        {/* icons */}
        <div className="flex  justify-between  space-x-4 text-lg">
          <Link to='/cart'>
           <SlBasket className="mr-3 text-black" />

          </Link>
          <FaRegUserCircle className=""/>
        </div>
      </nav>
    </div>
  );
}
