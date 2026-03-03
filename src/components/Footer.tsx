'use client';

import { Apple, Play, UtensilsCrossed, Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-dark-900 text-white pt-24 pb-12" id="download">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Call To Action Box */}
                <div className="bg-primary-500 rounded-[3rem] p-10 md:p-16 mb-24 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px] -mt-20 -mr-20 pointer-events-none"></div>

                    <div className="relative z-10 max-w-xl text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Taomlarga hoziroq buyurtma bering</h2>
                        <p className="text-primary-50 text-lg md:text-xl font-medium">BOBO foods ilovasini o'rnating va ilk buyurtmangizga 20% gacha chegirmani qabul qiling.</p>
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <a href="#" className="flex flex-1 items-center gap-3 bg-dark-900 text-white px-8 py-4 rounded-2xl hover:bg-dark-800 transition-all shadow-xl hover:-translate-y-1 justify-center group">
                            <Apple className="w-8 h-8 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-semibold text-gray-300">Yuklab olish</div>
                                <div className="text-lg font-bold leading-tight">App Store</div>
                            </div>
                        </a>
                        <a href="#" className="flex flex-1 items-center gap-3 bg-white text-dark-900 px-8 py-4 rounded-2xl hover:bg-gray-50 transition-all shadow-xl hover:-translate-y-1 justify-center group">
                            <Play className="w-7 h-7 fill-dark-900 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-semibold text-gray-500">Yuklab olish</div>
                                <div className="text-lg font-bold leading-tight text-dark-900">Google Play</div>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Footer Content */}
                <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-dark-800 pb-16">
                    <div className="col-span-1 md:col-span-1">
                        <a href="#" className="flex items-center gap-2 mb-6 group">
                            <div className="bg-primary-500 text-white p-2 rounded-xl">
                                <UtensilsCrossed size={24} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">
                                BOBO <span className="text-primary-500">foods</span>
                            </span>
                        </a>
                        <p className="text-gray-400 font-medium mb-8">
                            Sizning sevimli taomlaringiz faqat bir teginish uzoqlikda. Eng tezkor va ishonchli xizmat.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-500 transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Kompaniya</h4>
                        <ul className="flex flex-col gap-4 text-gray-400 font-medium">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Biz haqimizda</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Karyera</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Hamkorlik</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Yordam</h4>
                        <ul className="flex flex-col gap-4 text-gray-400 font-medium">
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Yordam markazi</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Savol-Javob (FAQ)</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Maxfiylik siyosati</a></li>
                            <li><a href="#" className="hover:text-primary-500 transition-colors">Foydalanish shartlari</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Bog'lanish</h4>
                        <ul className="flex flex-col gap-4 text-gray-400 font-medium">
                            <li className="flex items-center gap-3">
                                <MapPin className="text-primary-500" size={20} />
                                <span>Toshkent shahri, Yunusobod</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-primary-500" size={20} />
                                <span>+998 71 200 00 00</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-primary-500" size={20} />
                                <span>info@bobofoods.uz</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-gray-500 font-medium text-sm">
                    &copy; {new Date().getFullYear()} BOBO Foods LLC. Barcha huquqlar himoyalangan.
                </div>
            </div>
        </footer>
    );
}
