import Link from "next/link";

const sections = [
  {title:"Portfolio", links:[["Selected work","/#work"],["Experience","/#experience"],["Skills","/#skills"],["Résumé","/resume"]]},
  {title:"Studio", links:[["Store","/store"],["Services","/services"],["Pricing","/pricing"],["Contact","/contact"]]},
  {title:"Explore", links:[["Projects","/projects"],["Products","/products"],["Lab","/lab"],["About","/about"]]},
];

export function Footer(){
  return <footer className="public-footer">
    <div className="footer-grid">
      <div>
        <Link className="footer-name" href="/">ShivSastra</Link>
        <p>Shivam Shukla<br/>Backend &amp; AI Engineer</p>
      </div>
      {sections.map(({title,links})=><nav key={title} aria-label={"Footer "+title}>
        <strong>{title}</strong>
        {links.map(([label,to])=><Link href={to} key={to}>{label}</Link>)}
      </nav>)}
    </div>
    <div className="footer-base">
      <span>© {new Date().getFullYear()} Shivam Shukla</span>
      <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refunds">Refunds</Link>
      <a href="#main-content">Back to top ↑</a>
    </div>
  </footer>
}
