"use client"
import VariableProximity from "@/components/VariableProximity"
import "./footer.scss"
import Link from "next/link"
import { Quote } from "lucide-react"
import { handleScroll } from "../Header/Header"

const Footer = () => {
  return (
    <footer id="footer_section">
      <div className="footer container mx-auto pt-10">
        <div className="container mx-auto flex flex-col">
          <div className="footer_brand pointer-events-none w-full select-none">
            <div className="mb-2 w-20 text-2xl">
              <VariableProximity label="THE" />
            </div>
            <VariableProximity
              label="PORTFLiX"
              customClassName="footer_brand_text"
            />
          </div>

          <div className="mb-8 grid grid-cols-12">
            <p className="col-span-4 text-4xl tracking-[0.4px] max-md:col-span-7 max-sm:col-span-12 max-sm:text-2xl">
              <span className="text-[#3face7]">
                <Quote />
              </span>
              Build things that matter, even when no one is watching.
            </p>

            <div className="footer_nav_links col-span-8 my-4 flex flex-wrap items-end justify-end gap-4 max-md:col-span-5 max-sm:col-span-12">
              <Link href="#hero_section" onClick={handleScroll}>
                Home
              </Link>
              <Link href="#about_section" onClick={handleScroll}>
                About
              </Link>
              <Link href="#works_section" onClick={handleScroll}>
                Works
              </Link>
              <Link href="#blogs_section" onClick={handleScroll}>
                Blogs
              </Link>
              <Link href="#contact_section" onClick={handleScroll}>
                Contact
              </Link>
            </div>
          </div>
          <p className="mt-10 mb-5 text-center text-xl tracking-[0.5px]">
            Thank you for coming this far!
          </p>
        </div>
      </div>
      <div className="mx-auto bg-black">
        <p className="m-0 flex flex-wrap items-center justify-center px-4 py-4 text-center">
          Copyright &copy; 2024 &nbsp; | &nbsp; Crafted with &nbsp;&nbsp;
          <span className="heart_icon" style={{ width: "22px" }}></span> &nbsp;
          by Bhagabati Prasad
        </p>
      </div>
    </footer>
  )
}

export default Footer
