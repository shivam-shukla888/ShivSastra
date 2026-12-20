import Link from "next/link";

export function Footer(){
  return <footer className="border-t border-[#d7cec7] bg-[#f5f2ed]">
    <div className="flex flex-wrap items-center justify-between gap-4 mx-auto w-[88%] max-w-[1240px] py-7 text-sm">
      <span>© {new Date().getFullYear()} Shivam Shukla</span>
      <nav aria-label="More" className="flex flex-wrap gap-x-5 text-xs">
        {["Projects","Store","Services","Lab","Privacy","Terms","Refunds"].map(label=>
          <Link className="py-3 hover:underline" key={label} href={"/"+label.toLowerCase()}>{label}</Link>)}
      </nav>
      <a href="#main-content" className="py-3 text-oxblood">Back to top ↑</a>
    </div>
  </footer>;
}
