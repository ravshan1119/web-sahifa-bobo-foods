'use client';

import { motion } from 'framer-motion';

export default function HowItWorks() {
    const steps = [
        {
            num: "01",
            title: "Ilovani yuklab oling",
            desc: "App Store yoki Google Play orqali BOBO foods ilovasini tekinga o'rnating va o'z hisobingizni ishlating.",
            image: "📱"
        },
        {
            num: "02",
            title: "Taomni tanlang",
            desc: "Keng menyudan eng yoqtirgan fast-food, ichimlik yoki shirinliklarni savatga qo'shing.",
            image: "🍔"
        },
        {
            num: "03",
            title: "Tezkor yetkazib berish",
            desc: "Manzilni kiritib, to'lovni tasdiqlang va xaritada iliq taomingiz qanday yetib kelayotganini kuzating!",
            image: "🛵"
        }
    ];

    return (
        <section className="py-24 bg-gray-50" id="how-it-works">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-3">Qanday ishlaydi?</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">Taom buyurtma qilish yanada osonlashdi</h3>
                    <p className="text-gray-600 text-lg">
                        Atigi 3 qadam bilan kunlik ovqatlanish tashvishlaridan qutulasiz. Vaqtingizni o'zingizga ajrating!
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line for Desktop */}
                    <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-1 bg-gray-200 -translate-y-1/2 z-0">
                        <div className="absolute top-0 left-0 h-full bg-primary-500 w-full opacity-30 rounded"></div>
                        {/* Animated Progress Line */}
                        <motion.div
                            initial={{ width: "0%" }}
                            whileInView={{ width: "100%" }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            viewport={{ once: true }}
                            className="absolute top-0 left-0 h-full bg-primary-500 rounded"
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative z-10">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.3 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className="flex flex-col items-center text-center relative group"
                            >
                                {/* Number Bubble */}
                                <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center mb-8 border-4 border-gray-50 relative group-hover:-translate-y-2 transition-transform duration-300">
                                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary-500 rounded-full font-bold text-white flex items-center justify-center shadow-lg border-2 border-white text-lg">
                                        {step.num}
                                    </div>
                                    <span className="text-4xl">{step.image}</span>
                                </div>

                                <h4 className="text-2xl font-bold text-dark-900 mb-4">{step.title}</h4>
                                <p className="text-gray-600 leading-relaxed font-medium">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Call to action mid-page */}
                <div className="mt-24 text-center">
                    <a href="#download" className="inline-flex items-center gap-3 bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-1">
                        Birinchi buyurtmani boshlash
                    </a>
                </div>
            </div>
        </section>
    );
}
