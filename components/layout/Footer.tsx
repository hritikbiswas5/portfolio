type FooterProps={
 socialLinks:{label:string,href:string}[]
}

export default function Footer({socialLinks}:FooterProps){
 return(
  <footer className="border-t border-border mt-24">
   <div className="max-w-[1440px] mx-auto px-6 py-8 flex items-center justify-between text-xs">
    <span>© {new Date().getFullYear()} SANITY</span>
    <div className="flex gap-6">
     {socialLinks.map(link=>(
      <a key={link.href} href={link.href} className="uppercase tracking-wide">
       {link.label}
      </a>
     ))}
    </div>
   </div>
  </footer>
 )
}