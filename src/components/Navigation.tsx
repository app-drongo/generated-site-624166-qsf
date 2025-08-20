// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T12:40:06.640Z
// Section: navigation
// Category: navigation
// Template ID: navigation-c001
// Page: layout
// Component: Navigation

export default function Navbar() { return ( <nav className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center"> <div className="flex items-center"> <Link href="/" className="text-2xl font-bold text-primary">OpenBank</Link> <ul className="ml-12 flex space-x-6"> <li><Link href="/" className="text-gray-600 hover:text-primary">Home</Link></li> <li><Link href="/about" className="text-gray-600 hover:text-primary">About</Link></li> <li><Link href="/services" className="text-gray-600 hover:text-primary">Services</Link></li> <li><Link href="/portfolio" className="text-gray-600 hover:text-primary">Portfolio</Link></li> <li><Link href="/contact" className="text-gray-600 hover:text-primary">Contact</Link></li> </ul> </div> <Button variant="primary" className="px-6 py-2 rounded-md">Get Started</Button> </nav> ); }