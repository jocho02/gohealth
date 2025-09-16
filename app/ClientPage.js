'use client';

import React, { useState, useMemo, useEffect } from 'react';

// --- SVG Icons ---
const HomeIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const ShoppingCartIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.16"></path></svg>;
const UserIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const SearchIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const PlusCircleIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>;
const MinusCircleIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>; 
const ChevronLeftIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="15 18 9 12 15 6"></polyline></svg>;
const SpecialDrinkIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-container-icon lucide-container"><path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/><path d="M10 21.9V14L2.1 9.1"/><path d="m10 14 11.9-6.9"/><path d="M14 19.8v-8.1"/><path d="M18 17.5V9.4"/></svg>;
const CoffeeIcon = ({ อาหารเสริม }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pill-icon lucide-pill" ><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>;
const TeaIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-milk-icon lucide-milk"><path d="M8 2h8"/><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"/><path d="M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/></svg>;
const SmoothieIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dumbbell-icon lucide-dumbbell"><path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/></svg>;

const GoDrinkLogo = () => (
    <div className="flex items-center space-x-2">
        <svg width="20px" height="20px" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path fill="#000000" d="M165.906 18.688C15.593 59.28-42.187 198.55 92.72 245.375h-1.095c.635.086 1.274.186 1.906.28 8.985 3.077 18.83 5.733 29.532 7.94C173.36 273.35 209.74 321.22 212.69 368c-33.514 23.096-59.47 62.844-59.47 62.844L179.5 469.53 138.28 493h81.97c-40.425-40.435-11.76-85.906 36.125-85.906 48.54 0 73.945 48.112 36.156 85.906h81.126l-40.375-23.47 26.283-38.686s-26.376-40.4-60.282-63.406c3.204-46.602 39.5-94.167 89.595-113.844 10.706-2.207 20.546-4.86 29.53-7.938.633-.095 1.273-.195 1.908-.28h-1.125c134.927-46.82 77.163-186.094-73.157-226.69-40.722 39.37 6.54 101.683 43.626 56.877 36.9 69.08 8.603 127.587-72.28 83.406-11.88 24.492-34.213 41.374-60.688 41.374-26.703 0-49.168-17.167-60.97-42-81.774 45.38-110.512-13.372-73.437-82.78 37.09 44.805 84.35-17.508 43.626-56.876zm90.79 35.92c-27.388 0-51.33 27.556-51.33 63.61 0 36.056 23.942 62.995 51.33 62.995 27.387 0 51.327-26.94 51.327-62.994 0-36.058-23.94-63.61-51.328-63.61z"/></svg>
        <span className="text-2xl font-bold tracking-wider">Gohealt</span>
    </div>
);

const categories = [
    { name: 'supplementary', thaiName: 'อาหารเสริม', icon: CoffeeIcon, color: 'bg-red-400' },
    { name: 'drink', thaiName: 'เครื่องดื่ม', icon: TeaIcon, color: 'bg-red-400' },
    { name: 'equipment', thaiName: 'อุปกรณ์ออกกำลังกาย', icon: SmoothieIcon, color: 'bg-red-400' },
    { name: 'lend', thaiName: 'ให้เช่า', icon: SpecialDrinkIcon, color: 'bg-red-400' },
];

// --- Components ---

// ===== [START] NEW TOAST COMPONENT =====
const Toast = ({ message }) => {
    // This component will only render if there is a message.
    if (!message) {
        return null;
    }

    return (
        <div className="fixed bottom-24 md:bottom-10 right-1/2 translate-x-1/2 md:right-10 md:translate-x-0 bg-gray-800 text-white py-3 px-6 rounded-full shadow-lg z-50 animate-bounce">
            <span>✅ {message}</span>
        </div>
    );
};
// ===== [END] NEW TOAST COMPONENT =====

//const Header = () => (<header className="sticky top-0 z-20 bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-4 flex justify-between items-center shadow-lg"><GoDrinkLogo /><div className="flex items-center space-x-4"><SearchIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" /><UserIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" /></div></header>);
const Header = ({ onLogoClick }) => (
    <header className="sticky top-0 z-20 bg-gradient-to-r from-red-500 to-pink-400 text-white p-4 flex justify-between items-center shadow-lg">
        <button onClick={onLogoClick} className="cursor-pointer transition-transform duration-200 hover:scale-105">
            <GoDrinkLogo />
        </button>
        <div className="flex items-center space-x-4">
            <SearchIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" />
            <UserIcon className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity" />
        </div>
    </header>
);
const WelcomeBanner = () => (<div className="p-6 sm:p-8 bg-gradient-to-r from-red-500 to-pink-400 text-white rounded-xl mb-8 shadow-lg"><h2 className="text-3xl font-bold mb-2">ยินดีต้อนรับสมาชิก Gohealt</h2><p className="text-lg opacity-90">ที่นี้คือที่ของคนผอมอยากอยากล่ำ คนอ้วนที่อยากลีน</p></div>);
const CategoryNav = ({ onSelectCategory }) => (<div className="mb-8"><h3 className="text-2xl font-bold text-gray-800 mb-4">สินค้าแนะนำ</h3><div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{categories.map((cat) => (<div key={cat.name} onClick={() => onSelectCategory(cat.name)} className={`${cat.color} p-4 rounded-xl text-center shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer`}><cat.icon className="h-8 w-8 mx-auto mb-2 text-purple-600" /><span className="font-semibold text-gray-700">{cat.thaiName}</span></div>))}</div></div>);
const ProductCard = ({ product, onAddToCart }) => (<div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group flex flex-col"><img src={product.image} alt={product.name} className="w-full h-48 object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Image+Not+Found'; }} /><div className="p-4 flex flex-col flex-grow"><h4 className="text-lg font-bold text-gray-800">{product.name}</h4><p className="text-sm text-gray-500 mb-3">{product.thaiName}</p><p className="text-gray-600 text-sm flex-grow">{product.description}</p><div className="mt-4 flex justify-between items-center"><span className="text-xl font-extrabold text-purple-600">฿{product.price}</span><button onClick={() => onAddToCart(product)} className="bg-purple-500 text-white rounded-full p-2 group-hover:bg-purple-600 group-hover:scale-110 transition-all duration-200"><PlusCircleIcon className="w-6 h-6" /></button></div></div></div>);
//const BottomNav = ({ activeView, setActiveView }) => { const navItems = [{ name: 'Home', thaiName: 'หน้าหลัก', icon: HomeIcon, view: 'home' }, { name: 'Menu', thaiName: 'เมนู', icon: CoffeeIcon, view: 'menu' }, { name: 'Cart', thaiName: 'ตะกร้า', icon: ShoppingCartIcon, view: 'cart' }, { name: 'Profile', thaiName: 'โปรไฟล์', icon: UserIcon, view: 'profile' },]; return (<nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] md:hidden z-20"><div className="flex justify-around items-center h-16">{navItems.map(item => (<button key={item.name} onClick={() => setActiveView(item.view)} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeView === item.view ? 'text-purple-600' : 'text-gray-500'}`}><item.icon className="w-6 h-6" /><span className="text-xs font-medium">{item.thaiName}</span></button>))}</div></nav>); };
const BottomNav = ({ activeView, setActiveView, onHomeClick }) => {
    const navItems = [
        { name: 'Home', thaiName: 'หน้าหลัก', icon: HomeIcon, view: 'home' },
        { name: 'Menu', thaiName: 'เมนู', icon: CoffeeIcon, view: 'menu' },
        { name: 'Cart', thaiName: 'ตะกร้า', icon: ShoppingCartIcon, view: 'cart' },
        { name: 'Profile', thaiName: 'โปรไฟล์', icon: UserIcon, view: 'profile' },
    ];
    return (
        <nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] md:hidden z-20">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => {
                    // This logic ensures the correct handler is called for each button.
                    const clickHandler = () => {
                        if (item.view === 'home') {
                            onHomeClick();
                        } else {
                            setActiveView(item.view);
                        }
                    };
                    
                    return (
                        <button key={item.name} onClick={clickHandler} className={`flex flex-col items-center justify-center space-y-1 transition-colors ${activeView === item.view ? 'text-blue-600' : 'text-gray-500'}`}>
                            <item.icon className="w-6 h-6" />
                            <span className="text-xs font-medium">{item.thaiName}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};
const CartView = ({ cart, onUpdateCart, onBack }) => {
    const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
    const handleQuantityChange = (product, change) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            const newQuantity = existingItem.quantity + change;
            if (newQuantity > 0) { onUpdateCart(product, newQuantity); }
            else { onUpdateCart(product, 0); }
        }
    };
    return (<div className="p-4 bg-gray-50 min-h-screen">
        <div className="flex items-center mb-6"><button onClick={onBack} className="p-2 mr-2 rounded-full hover:bg-gray-200">
            <ChevronLeftIcon className="w-6 h-6 text-gray-700" /></button>
            <h2 className="text-3xl font-bold text-gray-800">ตะกร้าของคุณ</h2></div>{cart.length === 0 ? 
            (<div className="text-center py-20"><ShoppingCartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" /><p className="text-gray-500 text-lg">ตะกร้าของคุณว่างเปล่า</p><button onClick={onBack} className="mt-6 bg-purple-500 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-purple-600 transition-colors">เลือกซื้อสินค้าต่อ</button></div>) : (<div className="space-y-4">{cart.map(item => (<div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center"><img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover mr-4" /><div className="flex-grow"><h3 className="font-bold text-gray-800">{item.name}</h3><p className="text-purple-600 font-semibold">฿{item.price}</p></div><div className="flex items-center space-x-3"><button onClick={() => handleQuantityChange(item, -1)} className="text-purple-500 rounded-full hover:bg-purple-100 p-1"><MinusCircleIcon className="w-6 h-6" /></button><span className="font-bold text-lg w-8 text-center">{item.quantity}</span><button onClick={() => handleQuantityChange(item, 1)} className="text-purple-500 rounded-full hover:bg-purple-100 p-1"><PlusCircleIcon className="w-6 h-6" /></button></div></div>))}{<div className="mt-8 pt-6 border-t-2 border-gray-200 border-dashed"><h3 className="text-xl font-bold mb-4">สรุปรายการสั่งซื้อ</h3><div className="space-y-2 text-gray-700"><div className="flex justify-between"><span>ราคาสินค้า</span><span>฿{total.toFixed(2)}</span></div><div className="flex justify-between">
        {/* <span>ค่าจัดส่ง</span><span>ฟรี</span> */}
        </div><div className="flex justify-between font-bold text-xl text-gray-800 pt-2 border-t mt-2">
        <span>ยอดรวมทั้งหมด</span><span>฿{total.toFixed(2)}</span></div></div><button className="w-full mt-6 bg-purple-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-purple-700 transition-colors text-lg">ชำระเงิน</button></div>}</div>)}</div>);
};

// --- Main App Component ---
export default function ClientPage({ initialProducts }) {
    const [activeView, setActiveView] = useState('home');
    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    // ===== [START] NEW STATE FOR TOAST =====
    const [toastMessage, setToastMessage] = useState('');
    // ===== [END] NEW STATE FOR TOAST =====

    const products = initialProducts;
    // ===== [START] NEW FUNCTION TO HANDLE GOING HOME =====
    const handleGoHome = () => {
        setActiveView('home');
        setSelectedCategory(null); // Also reset the category filter
    };
    // ===== [END] NEW FUNCTION TO HANDLE GOING HOME =====
    // ===== [START] UPDATED FUNCTION =====
    const handleAddToCart = (productToAdd) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === productToAdd.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...productToAdd, quantity: 1 }];
        });

        // Show toast notification
        setToastMessage(`เพิ่ม "${productToAdd.thaiName}" ลงตะกร้าแล้ว`);
        // Hide toast after 3 seconds
        setTimeout(() => {
            setToastMessage('');
        }, 3000);
    };
    // ===== [END] UPDATED FUNCTION =====

    const handleUpdateCart = (productToUpdate, newQuantity) => { if (newQuantity <= 0) { setCart(prevCart => prevCart.filter(item => item.id !== productToUpdate.id)); } else { setCart(prevCart => prevCart.map(item => item.id === productToUpdate.id ? { ...item, quantity: newQuantity } : item)); } };
    const filteredProducts = useMemo(() => { if (!products) return []; if (!selectedCategory) return products; return products.filter(p => p.category === selectedCategory); }, [selectedCategory, products]);
    const handleSelectCategory = (categoryName) => { setSelectedCategory(categoryName); setActiveView('menu'); }

    // const renderView = () => {
    //     switch (activeView) {
    //         case 'cart': return <CartView cart={cart} onUpdateCart={handleUpdateCart} onBack={handleGoHome} />;
    //         case 'menu':
    //         case 'home':
    //         default: return (<div className="p-4 sm:p-6"><WelcomeBanner /><CategoryNav onSelectCategory={handleSelectCategory} /><div><div className="flex justify-between items-center mb-4"><h3 className="text-2xl font-bold text-gray-800">{selectedCategory ? `${selectedCategory} Drinks` : 'สินค้าแนะนำ'}</h3>{selectedCategory && (<button onClick={() => setSelectedCategory(null)} className="text-sm font-semibold text-purple-600 hover:underline">แสดงทั้งหมด</button>)}</div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{filteredProducts.map(product => (<ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />))}</div></div></div>);
    //     }
    // };

    const renderView = () => {
        switch (activeView) {
            case 'cart': 
                return <CartView cart={cart} onUpdateCart={handleUpdateCart} onBack={handleGoHome} />;
            
            case 'menu':
            case 'home':
            default:
                const productsToShow = selectedCategory ? filteredProducts : (products ? products.slice(0, 3) : []);

                return (
                    <div className="p-4 sm:p-6">
                        <WelcomeBanner />
                        <CategoryNav onSelectCategory={handleSelectCategory} />
                        <div>
                            <div className="flex justify-between items-center mb-4">
                               <h3 className="text-2xl font-bold text-gray-800">{selectedCategory ? `${selectedCategory} Drinks` : 'สินค้าแนะนำ'}</h3>
                               {selectedCategory && (
                                   <button onClick={() => setSelectedCategory(null)} className="text-sm font-semibold text-blue-600 hover:underline">แสดงทั้งหมด</button>
                               )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {productsToShow.map(product => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        </div>
                    </div>
                );
        }
    };


    return (
        <div className="bg-gray-50 min-h-screen font-sans pb-20 md:pb-0">
            <Header onLogoClick={handleGoHome} />
            <main>
                {renderView()}
            </main>
            <BottomNav 
                activeView={activeView} 
                setActiveView={setActiveView} 
                onHomeClick={handleGoHome}
            />
            {/* ===== [START] ADDED TOAST COMPONENT TO LAYOUT ===== */}
            <Toast message={toastMessage} />
            {/* ===== [END] ADDED TOAST COMPONENT TO LAYOUT ===== */}
        </div>
    );
}
