// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T12:40:06.934Z
// Section: hero
// Category: hero
// Template ID: hero-c001
// Page: home
// Component: Hero

export default function Hero() { return ( <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-32"> <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between"> <div className="max-w-xl"> <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Revolutionize Your Banking Experience</h1> <p className="text-gray-600 text-lg mb-8">OpenBank is a cutting-edge open banking platform that empowers you to take control of your financial future.</p> <div className="flex space-x-4"> <Button variant="primary" className="px-6 py-3 rounded-md">Get Started</Button> <Button variant="secondary" className="px-6 py-3 rounded-md flex items-center">Learn More <ArrowRight size={18} className="ml-2" /></Button> </div> </div> <div className="mt-12 md:mt-0"> <img src="/hero-image.png" alt="Hero Image" className="max-w-full" /> </div> </div> </section> );