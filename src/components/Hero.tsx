'use client';

import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden" id="about">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] opacity-30 pointer-events-none">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[100px] mix-blend-multiply" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100 rounded-full blur-[100px] mix-blend-multiply" />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-24">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 text-center md:text-left"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 font-semibold mb-6 border border-primary-100">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
                        </span>
                        BOBO restorani endi doim yoningizda
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-dark-900 mb-6 leading-[1.1]">
                        Mazali taomlar <br /> <span className="text-primary-500">bir teginishda</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto md:mx-0 font-medium">
                        Vaqtingizni qadrlang! BOBO foods yordamida sevimli fast-food taomlaringizni issiqqina holatda, kutilganidan ham tezroq qabul qiling.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                        <a href="#download" className="flex items-center gap-3 bg-dark-900 text-white px-8 py-4 rounded-2xl hover:bg-dark-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto justify-center group">
                            <Apple className="w-8 h-8 group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-semibold text-gray-300">Yuklab olish</div>
                                <div className="text-lg font-bold leading-tight">App Store</div>
                            </div>
                        </a>
                        <a href="#download" className="flex items-center gap-3 bg-primary-500 text-white px-8 py-4 rounded-2xl hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-1 w-full sm:w-auto justify-center group">
                            <Play className="w-7 h-7 fill-white group-hover:scale-110 transition-transform" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-semibold text-primary-100">Yuklab olish</div>
                                <div className="text-lg font-bold leading-tight">Google Play</div>
                            </div>
                        </a>
                    </div>

                    {/* Trsut Elements */}
                    <div className="mt-10 flex items-center justify-center md:justify-start gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center font-bold text-xs shadow-sm bg-cover bg-center`} style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})` }}></div>
                            ))}
                        </div>
                        <div className="text-sm font-medium text-gray-600">
                            <div className="flex text-amber-500 text-lg">★★★★★</div>
                            10,000+ baxtli mijozlar
                        </div>
                    </div>
                </motion.div>

                {/* Right side - App Mockup via CSS/HTML to avoid external assets */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
                    className="flex-1 relative flex justify-center mt-10 md:mt-0"
                >
                    {/* Decorative elements */}
                    <motion.div
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute -top-10 -right-5 md:top-20 md:-right-10 bg-white p-4 rounded-3xl shadow-2xl z-20 flex items-center gap-4 border border-gray-100"
                    >
                        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-2xl shadow-inner">🍔</div>
                        <div>
                            <div className="font-bold text-dark-900">Cheeseburger</div>
                            <div className="text-xs text-primary-500 font-bold font-mono">15 min qoldi...</div>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 -left-5 md:bottom-20 md:-left-10 bg-white p-4 rounded-3xl shadow-2xl z-20 flex hidden md:flex items-center gap-4 border border-gray-100"
                    >
                        <div className="bg-green-100 text-green-600 w-12 h-12 rounded-full flex items-center justify-center">
                            <div className="w-4 h-4 bg-green-500 rounded-full animate-ping absolute"></div>
                            <div className="w-4 h-4 bg-green-600 rounded-full relative"></div>
                        </div>
                        <div>
                            <div className="font-bold text-dark-900">Jonli Xarita</div>
                            <div className="text-xs text-gray-500 font-medium tracking-tight">Kuryer yaqinlashmoqda</div>
                        </div>
                    </motion.div>

                    {/* Simple Smartphone Mockup */}
                    <div className="w-[300px] h-[600px] border-[12px] border-dark-900 rounded-[3rem] shadow-2xl relative bg-gray-50 overflow-hidden transform relative z-10">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark-900 rounded-b-xl z-30"></div>

                        {/* App UI Simulation */}
                        <div className="h-full w-full flex flex-col">
                            <div className="bg-primary-500 text-white h-[40%] px-5 py-12 rounded-b-[2rem] shadow-md relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
                                <div className="text-sm opacity-90 mb-1 font-medium">Yetkazib berish manzili</div>
                                <div className="flex items-center gap-2 font-bold text-lg mb-8">
                                    Tashkent shahri ▼
                                </div>
                                <h2 className="text-3xl font-extrabold leading-tight shadow-sm">Nima yeyishni <br />xohlaysiz?</h2>
                            </div>

                            <div className="px-5 -mt-6 relative z-20">
                                <div className="bg-white rounded-2xl p-4 shadow-xl flex items-center justify-between">
                                    <span className="text-gray-400 text-sm font-medium">Sevimli taomingizni qidiring...</span>
                                    <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center text-primary-500">🔍</div>
                                </div>
                            </div>

                            <div className="px-5 mt-6 flex-1 flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-dark-900">Mashhur taomlar</h3>
                                    <span className="text-xs text-primary-500 font-bold">Barchasi</span>
                                </div>
                                <div className="flex gap-4 pb-2 -mx-5 px-5 overflow-hidden">
                                    <div className="min-w-[140px] bg-white rounded-3xl p-3 shadow-sm border border-gray-100 shrink-0">
                                        <div className="w-full h-24 bg-orange-50 rounded-2xl mb-3 flex items-center justify-center text-4xl shadow-inner">🍕</div>
                                        <div className="font-bold text-sm text-dark-900">Pepperoni</div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-primary-500 font-bold text-sm">65 ming</span>
                                            <div className="w-6 h-6 bg-dark-900 rounded-full text-white flex justify-center items-center text-xs">+</div>
                                        </div>
                                    </div>
                                    <div className="min-w-[140px] bg-white rounded-3xl p-3 shadow-sm border border-gray-100 shrink-0">
                                        <div className="w-full h-24 bg-yellow-50 rounded-2xl mb-3 flex items-center justify-center text-4xl shadow-inner">🍟</div>
                                        <div className="font-bold text-sm text-dark-900">Fri kartoshka</div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-primary-500 font-bold text-sm">20 ming</span>
                                            <div className="w-6 h-6 bg-dark-900 rounded-full text-white flex justify-center items-center text-xs">+</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Nav Simulation */}
                            <div className="bg-white h-20 border-t border-gray-100 rounded-b-[2rem] flex justify-around items-center px-4 pb-4">
                                <div className="w-10 h-10 bg-primary-50 text-primary-500 rounded-full flex justify-center items-center">🏠</div>
                                <div className="text-gray-300">❤️</div>
                                <div className="text-gray-300">🛒</div>
                                <div className="text-gray-300">👤</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
