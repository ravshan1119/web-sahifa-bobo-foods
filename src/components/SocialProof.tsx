'use client';

import { motion } from 'framer-motion';

export default function SocialProof() {
    const reviews = [
        {
            name: "Aziza Karimova",
            role: "Talaba",
            review: "Ajoyib ilova! Darsdan chiqib, uyga yetgunimcha issiqqina ovqatim tayyor turadi. Vaqtimni juda ko'p tejayapman.",
            avatar: "https://i.pravatar.cc/150?img=43"
        },
        {
            name: "Rustam Aliyev",
            role: "Dasturchi",
            review: "Kechasi ishlaganimda oshqozonim tez-tez ochiqadi. BOBO foods orqali yarim tunda ham eng tez yetkazib berish xizmatidan foydalanaman.",
            avatar: "https://i.pravatar.cc/150?img=11"
        },
        {
            name: "Nodira Umarova",
            role: "Menejer",
            review: "Ofisda tushlik vaqtida faqat BOBO Foods dan buyurtma beramiz. Jamoamiz bn ovqatlanish uchun juda qulay va hamyonbop.",
            avatar: "https://i.pravatar.cc/150?img=5"
        }
    ];

    return (
        <section className="py-24 bg-white" id="reviews">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                    <div className="flex-1">
                        <h2 className="text-primary-500 font-bold tracking-widest uppercase text-sm mb-3">Mijozlar fikri</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">Mijozlarimiz ilovamiz haqida nima deydi?</h3>
                    </div>
                    <div className="flex-1 flex justify-center md:justify-end items-center gap-6">
                        <div className="text-right">
                            <div className="text-5xl font-bold text-dark-900">4.9/5</div>
                            <div className="text-amber-500 text-xl tracking-widest">★★★★★</div>
                            <div className="text-gray-500 text-sm mt-1">App Store & Google Play</div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="text-primary-500 text-4xl mb-6 font-serif leading-none">"</div>
                            <p className="text-dark-800 text-lg mb-8 font-medium italic">
                                {item.review}
                            </p>
                            <div className="flex items-center gap-4">
                                <img src={item.avatar} alt={item.name} className="w-14 h-14 rounded-full border-2 border-primary-100 object-cover" />
                                <div>
                                    <h4 className="font-bold text-dark-900">{item.name}</h4>
                                    <span className="text-sm text-gray-500 font-medium">{item.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
