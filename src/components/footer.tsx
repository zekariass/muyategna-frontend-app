export default function Footer(): React.ReactNode {
    return (
        <footer className="bg-primary text-primary-foreground py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="font-semibold mb-4">About Us</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    How it works
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Careers
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Professionals</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Sign up as a Pro
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Trade Directory
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Cost & How-to Guides
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Customers</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Sign up as a Pro
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    My Account
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accent-foreground">
                                    Getting Started
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-sm mb-4">
                            AfriMuya connects Customers with Local Professionals, turning a time-consuming task into an easy!
                        </p>
                        <h4 className="font-semibold mb-2">Follow us:</h4>
                        <div className="flex space-x-4">
                            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                                <span className="text-xs">f</span>
                            </div>
                            <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center">
                                <span className="text-xs">t</span>
                            </div>
                            <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                                <span className="text-xs">y</span>
                            </div>
                            <div className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center">
                                <span className="text-xs">i</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-primary-foreground/20 pt-8 text-center">
                    <p className="text-sm text-primary-foreground/80">© 2025 AfriMuya. All rights reserved.</p>
                    <div className="mt-4">
                        <div className="flex flex-wrap justify-center items-center gap-2 text-sm text-primary-foreground/80">
                            <a href="#" className="hover:text-accent-foreground">
                                Terms of Use
                            </a>
                            <span>|</span>
                            <a href="#" className="hover:text-accent-foreground">
                                Privacy Policy
                            </a>
                            <span>|</span>
                            <a href="#" className="hover:text-accent-foreground">
                                Cookies
                            </a>
                            <span>|</span>
                            <a href="#" className="hover:text-accent-foreground">
                                Sitemap
                            </a>
                            <span>|</span>
                            <a href="#" className="hover:text-accent-foreground">
                                Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}