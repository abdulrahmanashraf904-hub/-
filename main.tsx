/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { Phone, MapPin, UtensilsCrossed, Flame, Soup, Leaf, PlusCircle, Star, Pizza, Sandwich, Box, QrCode } from "lucide-react";

const menuPage1 = {
  grills: {
    title: "المشويات",
    note: "تقدم مع: سلطة + طحينة + عيش + أرز",
    headers: ["الصنف", "ثمن", "ربع", "نص", "كيلو"],
    items: [
      { name: "كباب", prices: [125, 220, 425, 850] },
      { name: "كفتة", prices: [125, 220, 425, 820] },
      { name: "ريش", prices: [230, 450, 900, "-"] },
      { name: "طرب", prices: [230, 450, 900, "-"] },
    ]
  },
  chicken: {
    title: "الفراخ",
    note: "تقدم مع: سلطة + طحينة + عيش + أرز",
    headers: ["الصنف", "ربع ورك", "ربع صدر", "نصف", "فرخه"],
    items: [
      { name: "فراخ تيكا", prices: [110, 125, 250, 450] },
      { name: "فراخ شيش", prices: [110, 125, 250, 450] },
      { name: "فراخ شواية", prices: [110, 125, 250, 450] },
    ]
  },
  pigeons: {
    title: "الحمام",
    items: [
      { name: "فردة حمام محشي أرز", price: 200 },
      { name: "فردة حمام محشي فريك", price: 200 },
      { name: "جوز حمام محشي أرز", price: 400 },
      { name: "جوز حمام محشي فريك", price: 400 },
    ]
  },
  tajines: {
    title: "الطواجن",
    items: [
      { name: "ملوخية", price: 20 },
      { name: "بطاطس", price: 20 },
      { name: "فاصوليا", price: 20 },
    ]
  },
  stuffed: {
    title: "المحاشي",
    headers: ["الصنف", "صغير", "كبير"],
    items: [
      { name: "محشي ورق عنب", prices: [50, 100] },
      { name: "محشي مشكل", prices: [50, 100] },
    ]
  },
  mumbar: {
    title: "الممبار",
    headers: ["الصنف", "نص", "كيلو"],
    items: [
      { name: "ممبار", prices: [200, 400] },
    ]
  },
  specials: {
    title: "الأصناف الخاصة",
    items: [
      { name: "حواوشي", price: 40 },
      { name: "ساندوتش صاروخ فحم", price: 50 },
    ]
  },
  salads: {
    title: "السلطات والشوربة",
    items: [
      { name: "سلطة طحينة", price: 10 },
      { name: "سلطة خضرا", price: 10 },
      { name: "سلطة ثومية", price: 10 },
      { name: "سلطة مخلل", price: 10 },
      { name: "شوربة لسان", price: 15 },
    ]
  },
  extras: {
    title: "إضافات",
    items: [
      { name: "عيش سوري", price: 5 },
      { name: "باكت بطاطس", price: 20 },
    ]
  },
  sides: {
    title: "أطباق جانبية",
    items: [
      { name: "ارز بسمتي صغير", price: 25 },
      { name: "ارز بسمتي كبير", price: 25 },
      { name: "ارز شعرية صغير", price: 20 },
      { name: "ارز شعرية كبير", price: 35 },
    ]
  }
};

const menuPage2 = {
  pasta: {
    title: "المكرونات",
    items: [
      { name: "نجرسكو", price: 90 },
      { name: "ألفريدو", price: 80 },
      { name: "أربياتا", price: 60 },
      { name: "لازانيا", price: 115 },
    ]
  },
  crepe: {
    title: "الكريب",
    items: [
      { name: "كريب بطاطس", price: 50 },
      { name: "كريب صيامي", price: 50 },
      { name: "كريب كرسبي", price: 65 },
      { name: "كريب زنجر", price: 70 },
      { name: "كريب شاورما", price: 65 },
      { name: "كريب ميكس فراخ", price: 75 },
      { name: "كريب بانيه بلدي", price: 70 },
      { name: "كريب قصر الكبابجي (ميكس فراخ + بطاطس)", price: 100 },
    ]
  },
  pizza: {
    title: "البيتزا",
    headers: ["الصنف", "متوسط", "كبير"],
    items: [
      { name: "قصر الكبابجي", prices: [125, 160] },
      { name: "شاورما فراخ", prices: [100, 135] },
      { name: "تشيكن رانش", prices: [105, 140] },
      { name: "تشيكن باربكيو", prices: [105, 140] },
      { name: "كريسبي", prices: [105, 140] },
      { name: "مارجرينا", prices: [110, "-"] },
      { name: "ميكس جبن", prices: [120, "-"] },
      { name: "خضار صيامي", prices: [110, "-"] },
    ]
  },
  syrianSandwiches: {
    title: "ساندوتشات سوري",
    items: [
      { name: "شاورما فراخ سوري", price: 65 },
      { name: "بطاطس سوري", price: 40 },
      { name: "بطاطس موتزاريلا", price: 50 },
      { name: "زنجر", price: 65 },
      { name: "كرسبي", price: 65 },
      { name: "بانيه بلدي", price: 70 },
      { name: "فاهيتا", price: 70 },
    ]
  },
  friedChicken: {
    title: "ساندوتشات فرايد تشيكن",
    items: [
      { name: "تشيكن كلاسيك", price: 75, desc: "قطعه دجاج + حلقات طماطم + كابوتشا + مايونيز + صوص شيدر" },
      { name: "تشيكن رانش", price: 90, desc: "قطعه دجاج + حلقات الطماطم + كابوتشا + مايونيز + صوص شيدر + صوص رانش + قطع تركي" },
      { name: "تشيز برجر", price: 85, desc: "قطعه برجر + طماطم + خس + جبنه + بطاطس + كاتشب" },
      { name: "برجر كومبو", price: 100, desc: "قطعه برجر بيف + قطعه برجر تشيكن + بطاطس + كاتشب" },
      { name: "قصر الكبابجي", price: 130, desc: "2 قطعه برجر بيف + صوص من اختيارك + بطاطس + كاتشب" },
    ]
  },
  syrianFatta: {
    title: "الفتة السوري",
    items: [
      { name: "فتة شاورما دجاج", price: 100 },
    ]
  },
  syrianMeals: {
    title: "وجبات السوري",
    note: "جميع الوجبات تحتوي على: بطاطس + ثومية + كاتشب + مخلل",
    items: [
      { name: "وجبة عربي سنجل (6 قطع)", price: 80 },
      { name: "وجبة عربي دبل (12 قطعة)", price: 120 },
      { name: "بوكس الصحاب (18 قطعة)", price: 200 },
      { name: "بوكس العيلة (30 قطعة)", price: 300 },
      { name: "بوكس التوفير (6 قطع + نص فرخة شواية + أرز بسمتي)", price: 260 },
      { name: "بوكس المعلم (12 قطعة + ربع فرخة شواية + أرز بسمتي)", price: 320 },
    ]
  },
  sideExtras: {
    title: "إضافات جانبية",
    items: [
      { name: "أرز بسمتي صغير", price: 15 },
      { name: "أرز بسمتي كبير", price: 25 },
      { name: "أرز شعيرية صغير", price: 15 },
      { name: "أرز شعيرية كبير", price: 20 },
      { name: "تشيز فرينش فرايز", price: 35 },
      { name: "كلاسيك فرايز", price: 25 },
    ]
  }
};

const SectionHeader = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
      <Icon size={24} />
    </div>
    <h2 className="section-title mb-0">{title}</h2>
  </div>
);

interface PriceRowProps {
  name: string;
  prices: (number | string)[];
  key?: React.Key;
}

const PriceRow = ({ name, prices }: PriceRowProps) => (
  <div className="flex justify-between items-center py-3 border-b border-stone-100 last:border-0 hover:bg-stone-50/50 transition-colors px-2">
    <span className="font-medium text-lg">{name}</span>
    <div className="flex gap-4 md:gap-8">
      {prices.map((price, idx) => (
        <div key={idx} className="text-center min-w-[50px]">
          <span className="price-tag">{price}</span>
          {price !== "-" && <span className="text-xs text-stone-400 mr-1">ج.م</span>}
        </div>
      ))}
    </div>
  </div>
);

interface SinglePriceItemProps {
  name: string;
  price: number;
  desc?: string;
  key?: React.Key;
}

const SinglePriceItem = ({ name, price, desc }: SinglePriceItemProps) => (
  <div className="py-3 border-b border-stone-100 last:border-0 hover:bg-stone-50/50 transition-colors px-2">
    <div className="flex justify-between items-center">
      <span className="font-medium text-lg">{name}</span>
      <div>
        <span className="price-tag">{price}</span>
        <span className="text-xs text-stone-400 mr-1">ج.م</span>
      </div>
    </div>
    {desc && <p className="text-sm text-stone-500 mt-1 leading-relaxed">{desc}</p>}
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState(1);

  const containerVariants = {
    hidden: { opacity: 0, x: activePage === 1 ? -20 : 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.05
      }
    },
    exit: { opacity: 0, x: activePage === 1 ? 20 : -20 }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-brand-bg pb-20">
      {/* Header */}
      <header className="relative w-full h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-stone-950">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            src="input_file_0.png" 
            alt="قصر الكبابجي Banner" 
            className="w-full h-full object-cover md:object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-black/40"></div>
        </div>
        
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative z-10 text-center px-4 mt-32 md:mt-48"
        >
          <div className="inline-block bg-black/40 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <h1 className="text-5xl md:text-8xl font-bold text-white mb-3 drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] tracking-tight">مشويات قصر الكبابجي</h1>
            <p className="text-2xl md:text-4xl text-brand-secondary font-serif italic mb-8 drop-shadow-lg">قاصد كريم</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 bg-brand-primary text-white px-8 py-3 rounded-full shadow-xl text-base md:text-lg font-medium">
                <MapPin size={20} />
                <span>ديرمواس - شارع الجيش بجوار مركز الشباب</span>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-6xl mx-auto px-4 -mt-12 relative z-30 mb-12">
        <div className="flex bg-white rounded-2xl shadow-xl p-2 border border-stone-200">
          <button 
            onClick={() => setActivePage(1)}
            className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${activePage === 1 ? 'bg-brand-primary text-white shadow-lg' : 'text-stone-500 hover:bg-stone-50'}`}
          >
            <Flame size={20} />
            <span>المشويات والطواجن</span>
          </button>
          <button 
            onClick={() => setActivePage(2)}
            className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${activePage === 2 ? 'bg-brand-primary text-white shadow-lg' : 'text-stone-500 hover:bg-stone-50'}`}
          >
            <Pizza size={20} />
            <span>بيتزا وكريب وسوري</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 relative z-20">
        <AnimatePresence mode="wait">
          {activePage === 1 ? (
            <motion.div 
              key="page1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Grills Section */}
              <motion.section variants={itemVariants} className="menu-card p-6 lg:col-span-2">
                <SectionHeader title={menuPage1.grills.title} icon={Flame} />
                <div className="mb-4 flex justify-end gap-4 md:gap-8 text-xs font-bold text-stone-400 px-2 uppercase tracking-wider">
                  {menuPage1.grills.headers.slice(1).map((h, i) => <span key={i} className="min-w-[50px] text-center">{h}</span>)}
                </div>
                {menuPage1.grills.items.map((item, idx) => (
                  <PriceRow key={idx} name={item.name} prices={item.prices} />
                ))}
                <p className="mt-4 text-sm text-brand-primary/70 italic flex items-center gap-2">
                  <Star size={14} /> {menuPage1.grills.note}
                </p>
              </motion.section>

              {/* Chicken Section */}
              <motion.section variants={itemVariants} className="menu-card p-6 lg:col-span-2">
                <SectionHeader title={menuPage1.chicken.title} icon={UtensilsCrossed} />
                <div className="mb-4 flex justify-end gap-4 md:gap-8 text-xs font-bold text-stone-400 px-2 uppercase tracking-wider">
                  {menuPage1.chicken.headers.slice(1).map((h, i) => <span key={i} className="min-w-[50px] text-center">{h}</span>)}
                </div>
                {menuPage1.chicken.items.map((item, idx) => (
                  <PriceRow key={idx} name={item.name} prices={item.prices} />
                ))}
                <p className="mt-4 text-sm text-brand-primary/70 italic flex items-center gap-2">
                  <Star size={14} /> {menuPage1.chicken.note}
                </p>
              </motion.section>

              <div className="space-y-8">
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.pigeons.title} icon={Star} />
                  {menuPage1.pigeons.items.map((item, idx) => (
                    <SinglePriceItem key={idx} name={item.name} price={item.price} />
                  ))}
                </motion.section>
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.tajines.title} icon={Soup} />
                  {menuPage1.tajines.items.map((item, idx) => (
                    <SinglePriceItem key={idx} name={item.name} price={item.price} />
                  ))}
                </motion.section>
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.specials.title} icon={Flame} />
                  {menuPage1.specials.items.map((item, idx) => (
                    <SinglePriceItem key={idx} name={item.name} price={item.price} />
                  ))}
                </motion.section>
              </div>

              <div className="space-y-8">
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.stuffed.title} icon={Leaf} />
                  <div className="mb-4 flex justify-end gap-8 text-xs font-bold text-stone-400 px-2 uppercase tracking-wider">
                    {menuPage1.stuffed.headers.slice(1).map((h, i) => <span key={i} className="min-w-[50px] text-center">{h}</span>)}
                  </div>
                  {menuPage1.stuffed.items.map((item, idx) => (
                    <PriceRow key={idx} name={item.name} prices={item.prices} />
                  ))}
                </motion.section>
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.mumbar.title} icon={UtensilsCrossed} />
                  <div className="mb-4 flex justify-end gap-8 text-xs font-bold text-stone-400 px-2 uppercase tracking-wider">
                    {menuPage1.mumbar.headers.slice(1).map((h, i) => <span key={i} className="min-w-[50px] text-center">{h}</span>)}
                  </div>
                  {menuPage1.mumbar.items.map((item, idx) => (
                    <PriceRow key={idx} name={item.name} prices={item.prices} />
                  ))}
                </motion.section>
                <motion.section variants={itemVariants} className="menu-card p-6">
                  <SectionHeader title={menuPage1.sides.title} icon={PlusCircle} />
                  {menuPage1.sides.items.map((item, idx) => (
                    <SinglePriceItem key={idx} name={item.name} price={item.price} />
                  ))}
                </motion.section>
              </div>

              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage1.salads.title} icon={Soup} />
                {menuPage1.salads.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage1.extras.title} icon={PlusCircle} />
                {menuPage1.extras.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>
            </motion.div>
          ) : (
            <motion.div 
              key="page2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Pizza Section */}
              <motion.section variants={itemVariants} className="menu-card p-6 lg:col-span-2">
                <SectionHeader title={menuPage2.pizza.title} icon={Pizza} />
                <div className="mb-4 flex justify-end gap-8 text-xs font-bold text-stone-400 px-2 uppercase tracking-wider">
                  {menuPage2.pizza.headers.slice(1).map((h, i) => <span key={i} className="min-w-[50px] text-center">{h}</span>)}
                </div>
                {menuPage2.pizza.items.map((item, idx) => (
                  <PriceRow key={idx} name={item.name} prices={item.prices} />
                ))}
              </motion.section>

              {/* Crepe Section */}
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.crepe.title} icon={UtensilsCrossed} />
                {menuPage2.crepe.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>

              {/* Pasta Section */}
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.pasta.title} icon={Soup} />
                {menuPage2.pasta.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>

              {/* Syrian Sandwiches */}
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.syrianSandwiches.title} icon={Sandwich} />
                {menuPage2.syrianSandwiches.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>

              {/* Fried Chicken Sandwiches */}
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.friedChicken.title} icon={Flame} />
                {menuPage2.friedChicken.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} desc={item.desc} />
                ))}
              </motion.section>

              {/* Syrian Meals */}
              <motion.section variants={itemVariants} className="menu-card p-6 lg:col-span-2">
                <SectionHeader title={menuPage2.syrianMeals.title} icon={Box} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {menuPage2.syrianMeals.items.map((item, idx) => (
                    <SinglePriceItem key={idx} name={item.name} price={item.price} />
                  ))}
                </div>
                <p className="mt-4 text-sm text-brand-primary/70 italic flex items-center gap-2">
                  <Star size={14} /> {menuPage2.syrianMeals.note}
                </p>
              </motion.section>

              {/* Fatta & Side Extras */}
              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.syrianFatta.title} icon={Soup} />
                {menuPage2.syrianFatta.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>

              <motion.section variants={itemVariants} className="menu-card p-6">
                <SectionHeader title={menuPage2.sideExtras.title} icon={PlusCircle} />
                {menuPage2.sideExtras.items.map((item, idx) => (
                  <SinglePriceItem key={idx} name={item.name} price={item.price} />
                ))}
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* QR Code Section */}
      <section className="max-w-6xl mx-auto px-4 mt-20 mb-12">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <div className="relative z-10 text-center md:text-right flex-1">
            <div className="inline-flex items-center gap-3 text-brand-primary font-bold text-xl mb-4">
              <QrCode size={28} />
              <span>امسح الكود لعرض المنيو</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6 leading-tight">شارك المنيو مع أصدقائك</h2>
            <p className="text-xl text-stone-500 leading-relaxed max-w-xl">
              يمكنك الآن مشاركة هذا المنيو بسهولة عن طريق مسح الكود. اطلب أشهى المشويات والبيتزا في أي وقت!
            </p>
          </div>

          <div className="relative z-10 bg-stone-50 p-6 rounded-[2rem] border-4 border-white shadow-inner">
            <div className="bg-white p-4 rounded-2xl shadow-lg">
              <QRCodeSVG 
                value={typeof window !== "undefined" ? window.location.href : "https://qasr-el-kababji.com"} 
                size={200}
                level="H"
                includeMargin={true}
                imageSettings={{
                  src: "input_file_0.png",
                  x: undefined,
                  y: undefined,
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="mt-20 bg-stone-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-serif mb-8 text-brand-secondary">لطلب الأوردر</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {["01105512413", "01090293183", "01272583355", "01553744825"].map((num, i) => (
              <a 
                key={i} 
                href={`tel:${num}`}
                className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/10 transition-all group"
              >
                <Phone size={20} className="text-brand-secondary group-hover:scale-110 transition-transform" />
                <span className="text-xl font-mono">{num}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-col items-center gap-4 text-stone-400">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>ديرمواس - شارع الجيش بجوار مركز الشباب</span>
            </div>
            <p className="text-sm opacity-50 mt-4">© {new Date().getFullYear()} مشويات قصر الكبابجي - قاصد كريم</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
