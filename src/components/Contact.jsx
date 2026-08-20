import { FaMapMarkerAlt } from 'react-icons/fa';
import { ImageData } from '../data/data';

const Contact = () => {
    return (
        <section className="pt-24 bg-white relative" id="contact">
            <img
                src={ImageData.Dots7Data}
                alt=""
                className="absolute top-0 left-0 pointer-events-none"
            />
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
                {/* Left Side: Contact Info */}
                <div>
                    <h2 className="text-5xl font-[var(--font-raleway)] font-bold text-slate-900 sm:text-4xl mb-6">
                        Contact Us
                    </h2>
                    <p
                        className="text-xl font-normal bg-clip-text text-transparent mb-12"
                        style={{ backgroundImage: 'var(--bg-gradient)' }}
                    >
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's.
                    </p>

                    <div className="space-y-8">
                        <div>
                            <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <FaMapMarkerAlt color="#CD6129" size={20} />
                                <span className="underline">U.S. Office</span>
                            </h3>
                            <p className="text-sm font-medium text-slate-600">
                                Aadrila Technologies INC, <br /> 8 The Green,
                                Ste R, in the City of Dover County of Kent Zip
                                Code 19901.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <FaMapMarkerAlt color="#CD6129" size={20} />
                                <span className="underline">India Office</span>
                            </h3>
                            <p className="text-sm font-medium text-slate-600">
                                Aadrila Technologies Private Limited, <br />
                                Unit 707, Lotus Trade Centre, Sahakar Nagar, New
                                Link Road, Near D.N.Nagar, Andheri West, <br />
                                Mumbai, Maharashtra 400053.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <div className="bg-white rounded-2xl p-10 mt-10 border border-gray-100 shadow-md z-10">
                    <form className="space-y-6 pb-10">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <input
                                    type="text"
                                    id="fullName"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all placeholder-[#c6c8cc]"
                                    placeholder="Full Name"
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all placeholder-[#c6c8cc]"
                                    placeholder="Email"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <input
                                    type="tel"
                                    id="phone"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all placeholder-[#c6c8cc]"
                                    placeholder="Phone Number"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    id="company"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all placeholder-[#c6c8cc]"
                                    placeholder="Company Name"
                                />
                            </div>
                        </div>

                        <div>
                            <input
                                type="text"
                                id="inquiryType"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all placeholder-[#c6c8cc]"
                                placeholder="Inquiry Type"
                            />
                        </div>

                        <div>
                            <textarea
                                id="message"
                                rows="4"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none transition-all resize-none placeholder-[#c6c8cc]"
                                placeholder="Message"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary text-white font-semibold py-4 rounded-full shadow-lg shadow-primary/25 transition-all"
                        >
                            Send Inquiry
                        </button>
                    </form>
                </div>
            </div>

            {/* Footer Info */}
            <div className=" absolute -bottom-12 w-full lg:col-span-2 text-left text-white pb-20 text-sm pt-10 mt-0 space-y-2 bg-[#3E6EB4] p-6">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-sm font-normal pb-2.5">
                        © 2025 by Aadrila Technologies Private Limited CIN
                        U74999UP2017PTC094688
                    </p>
                    <p className="text-sm font-normal">
                        Registered Address: B-1, 127/K, Sector-K Aliganj,
                        Lucknow, Lucknow, <br /> Uttar Pradesh, India, 226024
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
