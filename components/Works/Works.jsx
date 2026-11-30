import Link from "next/link"
import WorksList from "./WorksList"
import { featuredProjects } from "@/lib/projects"
import "./works.scss"

const Works = () => {
  return (
    <section
      className="works_section container mx-auto pb-(--section-padding)"
      id="works_section"
    >
      <div className="sticky top-16 z-[-1] opacity-80">
        {/* <ThreeDMarqueeDemo /> */}
      </div>

      <div className="work_section_main grid grid-cols-12">
        <div className="col-span-2 max-md:col-span-12">
          <h2 className="section_heading mt-2">Works</h2>
        </div>
        <div className="col-span-10 max-md:col-span-12">
          <h2 className="section_main_desc mb-14 w-2/3 max-md:w-full">
            Production-grade systems engineered for scale, reliability, and
            real-world impact.
          </h2>

          {/* START: Main works block container */}
          <WorksList projects={featuredProjects} />
          {/* END: Main works block container */}
        </div>
      </div>
      <div className="mt-10 flex justify-center">
        <Link
          href="/projects"
          className="border border-white px-8 py-4 transition-all hover:border-[#3face7] hover:text-[#3face7]"
        >
          View all projects
        </Link>
      </div>
    </section>
  )
}

export default Works
