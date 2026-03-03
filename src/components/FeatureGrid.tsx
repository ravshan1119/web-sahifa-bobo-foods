'use client';

import { motion } from 'framer-motion';
import { Zap, MapPin, ShieldCheck, Gift } from 'lucide-react';

export default function FeatureGrid() {
    const features = [
        {
            icon: <Zap className="w-8 h-8 text-amber-500" />,
            title: "Bir teginishda buyurtma",
            desc: "Murakkab formalarsiz. Manzilni tanlang, taomni bosing va kuting! Hammasi soniyalar ichida.",
            color: "bg-amber-50 border-amber-100"
        },
        {
            icon: <MapPin className="w-8 h-8 text-primary-500" />,
            title: "Jonli xarita (Real-time tracking)",
            desc: "Buyurtmangiz aynan qayerda ekanligini xaritada har soniyada kuzatib boring. Kuryer qachon kelishini aniq bilasiz.",
            color: "bg-primary-50 border-primary-100"
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
            title: "Xavfsiz va oson to'lov",
            desc: "Click, Payme, yoki naqd pul. Bank kartangizni bir marta ulang va xavfsiz to'lovlarni amalga oshiring.",
            color: "bg-green-50 border-green-100"
        },
        {
            icon: <Gift className="w-8 h-8 text-purple-500" />,
            title: "Sodiqlik dasturi (Cashback)",
            desc: "Har bir xaridingizdan bonuslar oling va keyingi buyurtmalarni chegirma bilan harid qiling.",
            color: "bg-purple-50 border-purple-100"
        }
    ];

    return (
        <section className="py-24 bg-white" id="features">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-3">Imkoniyatlar</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">Sizga qulaylik yaratish uchun barcha imkoniyatlar</h3>
                    <p className="text-gray-600 text-lg">
                        BOBO foods ilovasi shunchaki ovqat buyurtma qilish uchun emas, u sizning vaqtingiz, xavfsizligingiz va hamyoningiz uchun eng to'g'ri tanlovdir.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className={`p-8 rounded-3xl border ${feature.color} bg-white hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-xl cursor-default group`}
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                                {feature.icon}
                            </div>
                            <h4 className="text-xl font-bold text-dark-900 mb-3">{feature.title}</h4>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
