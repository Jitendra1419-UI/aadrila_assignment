import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
                <div>
                    <h4 className="font-semibold text-lg">Aadrila.ai</h4>
                    <p className="mt-3 text-gray-600">
                        AI-powered automation platform for modern businesses.
                    </p>
                </div>

                <div>
                    <h5 className="font-semibold">Product</h5>
                    <ul className="mt-3 space-y-2 text-gray-600">
                        <li>Features</li>
                        <li>Use Cases</li>
                        <li>Pricing</li>
                    </ul>
                </div>

                <div>
                    <h5 className="font-semibold">Company</h5>
                    <ul className="mt-3 space-y-2 text-gray-600">
                        <li>About</li>
                        <li>Careers</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div>
                    <h5 className="font-semibold">Legal</h5>
                    <ul className="mt-3 space-y-2 text-gray-600">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                    </ul>
                </div>
            </div>

            <p className="text-center text-xs text-gray-500 mt-10">
                © 2026 Aadrila Technologies. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;
