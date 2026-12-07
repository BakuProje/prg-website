import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Product, ProductVariant } from '../types';
import { useCartStore } from '../store/cartStore';

// Asset Imports (.webp optimized)
import tvAnalogImg from '../assets/TV ANALOG.webp';
import tvAndroidImg from '../assets/TV Android.webp';
import ps3Img from '../assets/ps3.webp';
import ps4Img from '../assets/ps4.webp';
import ps4SetupImg from '../assets/PS 4 SETUP LANDCAPE.webp';
import ps3SetupImg from '../assets/PS 3 DAN TV SETUP.webp';
import playboxKelengkapanImg from '../assets/playboxkelengkapan.png';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem, openVariantModal } = useCartStore();
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [ps4Tab, setPs4Tab] = useState<'offline' | 'online'>('offline');
    const [activeTab, setActiveTab] = useState<'gameplay' | 'items'>('gameplay');
    const [enlargedMedia, setEnlargedMedia] = useState<{ type: 'image' | 'video', src: string, label: string } | null>(null);
    const [isLightboxAnimating, setIsLightboxAnimating] = useState(false);
    const [activeSlide, setActiveSlide] = useState(0);
    const [isSliderPaused, setIsSliderPaused] = useState(false);

    const detailSlides = product.isRentalPlace && product.priceListImage
        ? [
            { src: product.cover, label: product.name, contain: false },
            { src: product.priceListImage, label: 'Price List PRG PlayStation Racing Game', contain: true },
        ]
        : [{ src: product.cover, label: product.name, contain: false }];

    const openDetail = () => {
        setActiveSlide(0);
        setIsDetailOpen(true);
        setTimeout(() => setIsAnimating(true), 10);
    };

    const closeDetail = () => {
        setIsAnimating(false);
        setTimeout(() => {
            setIsDetailOpen(false);
        }, 350);
    };

    const { isCartOpen, isVariantOpen } = useCartStore();

    useEffect(() => {
        if (isDetailOpen || isCartOpen || isVariantOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { };
    }, [isDetailOpen, isCartOpen, isVariantOpen]);

    useEffect(() => {
        if (enlargedMedia) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => setIsLightboxAnimating(true), 10);
        } else if (!isDetailOpen) {
            document.body.style.overflow = '';
        }
        return () => { };
    }, [enlargedMedia, isDetailOpen]);

    const closeLightbox = () => {
        setIsLightboxAnimating(false);
        setTimeout(() => {
            setEnlargedMedia(null);
        }, 300);
    };

    useEffect(() => {
        if (!isDetailOpen || detailSlides.length <= 1 || isSliderPaused || enlargedMedia) return;
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % detailSlides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isDetailOpen, detailSlides.length, isSliderPaused, enlargedMedia]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (enlargedMedia) closeLightbox();
                else if (isDetailOpen) closeDetail();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [enlargedMedia, isDetailOpen]);

    // Keep isVideoOpen as alias for backward compatibility
    const isVideoOpen = isDetailOpen;

    if (product.comingSoon) {
        return (
            <div className="relative group">
                <div className="glass-card rounded-2xl overflow-hidden transition-all duration-500">
                    {/* Cover */}
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-dark-800 flex items-center justify-center">
                        {product.cover ? (
                            <>
                                <img
                                    src={product.cover}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center opacity-60 transition-transform duration-700 group-hover:scale-105"
                                    width="400"
                                    height="224"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
                            </>
                        ) : (
                            <div className="w-full h-full bg-dark-600 flex items-center justify-center">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-600">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </div>
                        )}
                    </div>
                    <div className="p-5">
                        <h3 className="font-montserrat font-bold text-lg text-gray-500 mb-2">
                            {product.name}
                        </h3>
                        <p className="text-gray-600 text-sm font-inter">Segera hadir</p>
                    </div>
                </div>
                {/* Coming Soon Badge */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-neon-blue/20 text-neon-blue text-xs font-montserrat font-bold rounded-md border border-neon-blue/30 tracking-wider">
                        COMING SOON
                    </span>
                </div>

                {/* Rating Badge */}
                {product.rating && (
                    <div className="absolute top-4 right-4 z-10">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-900/60 backdrop-blur-md border border-white/10 shadow-lg">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-neon-blue">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                            <span className="font-montserrat font-bold text-sm text-white">
                                {product.rating.toFixed(1)}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    const handleAddToCart = () => {
        if (product.hasVariant) {
            openVariantModal(product);
        } else {
            addItem(product);
        }
    };

    return (
        <>
            <div
                className="glass-card rounded-2xl overflow-hidden transition-all duration-500 glass-card-hover group flex flex-col cursor-pointer"
                onClick={openDetail}
            >
                {/* Cover */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-dark-900/80 flex items-center justify-center">
                    {product.coverVideo ? (
                        <video
                            src={product.coverVideo}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <img
                            src={product.cover}
                            alt={product.name}
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            width="400"
                            height="224"
                            loading="lazy"
                            decoding="async"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent pointer-events-none" />

                    {/* Category Badge */}
                    {product.isRentalPlace && (
                        <div className="absolute top-4 left-4 z-10">
                            <span className="px-3 py-1 bg-neon-blue/20 text-neon-blue text-[10px] font-montserrat font-bold rounded-md border border-neon-blue/30 tracking-wider backdrop-blur-md">
                                RENTAL TEMPAT
                            </span>
                        </div>
                    )}
                    {product.isBillingProduct && (
                        <div className="absolute top-4 left-4 z-10">
                            <span className="px-3 py-1 bg-neon-blue/20 text-neon-blue text-[10px] font-montserrat font-bold rounded-md border border-neon-blue/30 tracking-wider backdrop-blur-md">
                                PRG BILLING
                            </span>
                        </div>
                    )}

                    {/* Rating Badge */}
                    {product.rating && (
                        <div className="absolute top-4 right-4 z-10">
                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-900/60 backdrop-blur-md border border-white/10 shadow-lg">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-neon-blue">
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                                <span className="font-montserrat font-bold text-sm text-white">
                                    {product.rating.toFixed(1)}
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-montserrat font-bold text-base text-white mb-1 group-hover:text-neon-blue transition-colors duration-300 line-clamp-2">
                        {product.name}
                    </h3>

                    <div className="mt-auto pt-3 flex items-center justify-between border-t border-white/5">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-500 font-inter uppercase tracking-wider mb-0.5">
                                {product.priceLabel ? product.priceLabel : product.isRentalPlace ? 'Main Di Tempat' : 'Harga Sewa'}
                            </span>
                            <div className="flex items-baseline gap-1">
                                <span className="font-montserrat font-black text-neon-blue text-lg">
                                    Rp {product.price.toLocaleString('id-ID')}
                                </span>
                                <span className="text-[10px] text-gray-500 font-inter">
                                    {product.priceUnit || '/hari'}
                                </span>
                            </div>
                        </div>

                        {product.isRentalPlace && product.locationUrl ? (
                            <a
                                href={product.locationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-neon-blue/20 border border-white/10 hover:border-neon-blue/30 text-white transition-all duration-300 group/map"
                                aria-label="Buka lokasi Tempat Rental PS di Google Maps"
                                title="Buka Lokasi di Google Maps"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/map:scale-110 transition-transform text-neon-blue">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </a>
                        ) : (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToCart();
                                }}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-neon-blue/20 border border-white/10 hover:border-neon-blue/30 text-white transition-all duration-300 group/cart"
                                aria-label="Tambah ke keranjang"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/cart:scale-110 transition-transform">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Full-Page Detail View */}
            {isDetailOpen && createPortal(
                <div
                    data-detail-modal="true"
                    className="fixed inset-0 z-[150] bg-[#050816] overflow-y-auto"
                    style={{
                        opacity: isAnimating ? 1 : 0,
                        transform: isAnimating ? 'scale(1)' : 'scale(0.95)',
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                >
                    {/* Two-column layout */}
                    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
                        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">

                            {/* ===== LEFT COLUMN: Image + Description ===== */}
                            <div className="flex-1 min-w-0 space-y-6">

                                {/* Kembali Button — Above image */}
                                <button
                                    onClick={closeDetail}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all duration-200 group w-fit"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-0.5 transition-transform duration-200">
                                        <path d="M19 12H5" />
                                        <path d="M12 5l-7 7 7 7" />
                                    </svg>
                                    <span className="font-montserrat font-semibold text-sm">Kembali</span>
                                </button>

                                {/* Main Product Media / Video / 2-Slide Auto-Slider - Clickable for Zoom */}
                                <div
                                    onMouseEnter={() => setIsSliderPaused(true)}
                                    onMouseLeave={() => setIsSliderPaused(false)}
                                    className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,212,255,0.08)] group bg-dark-900/60 hover:border-neon-blue/40 transition-all duration-300"
                                >
                                    {product.isBillingProduct && product.coverVideo ? (
                                        <div
                                            onClick={() => setEnlargedMedia({ type: 'video', src: product.coverVideo!, label: product.name })}
                                            className="w-full h-[230px] sm:h-[340px] md:h-[400px] bg-dark-950 flex items-center justify-center cursor-pointer"
                                        >
                                            <video
                                                src={product.coverVideo}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className="flex w-full transition-transform duration-700 ease-in-out"
                                            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                                        >
                                            {detailSlides.map((slide, idx) => (
                                                <div
                                                    key={idx}
                                                    onClick={() => setEnlargedMedia({ type: 'image', src: slide.src, label: slide.label })}
                                                    className={`w-full flex-shrink-0 flex items-center justify-center cursor-pointer ${detailSlides.length > 1 ? 'h-[230px] sm:h-[340px] md:h-[380px] bg-dark-950' : ''}`}
                                                >
                                                    <img
                                                        src={slide.src}
                                                        alt={slide.label}
                                                        className={`w-full ${detailSlides.length > 1 ? `h-full ${slide.contain ? 'object-contain' : 'object-cover'}` : 'object-cover transition-transform duration-700 group-hover:scale-105'}`}
                                                        style={detailSlides.length > 1 ? undefined : { maxHeight: (product.id === 'ps3-only' || product.id === 'ps4-only') ? '320px' : '420px' }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                                    {/* Slide Badge (top-left) when multi-slide */}
                                    {detailSlides.length > 1 && (
                                        <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-montserrat font-bold text-white">
                                            {activeSlide === 0 ? 'Tempat Rental' : 'Price List'} ({activeSlide + 1}/{detailSlides.length})
                                        </div>
                                    )}

                                    {/* Prev / Next Arrows when multi-slide */}
                                    {detailSlides.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveSlide((prev) => (prev - 1 + detailSlides.length) % detailSlides.length);
                                                }}
                                                aria-label="Slide sebelumnya"
                                                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-neon-blue/30 border border-white/15 flex items-center justify-center text-white opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="15 18 9 12 15 6" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveSlide((prev) => (prev + 1) % detailSlides.length);
                                                }}
                                                aria-label="Slide berikutnya"
                                                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-neon-blue/30 border border-white/15 flex items-center justify-center text-white opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="9 18 15 12 9 6" />
                                                </svg>
                                            </button>

                                            {/* Dot Indicators */}
                                            <div className="absolute bottom-3 right-4 z-20 flex items-center gap-2">
                                                {detailSlides.map((_, idx) => (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveSlide(idx);
                                                        }}
                                                        aria-label={`Pilih slide ${idx + 1}`}
                                                        className={`h-2 rounded-full transition-all duration-300 ${activeSlide === idx
                                                            ? 'w-6 bg-neon-blue shadow-[0_0_8px_rgba(0,212,255,0.8)]'
                                                            : 'w-2 bg-white/40 hover:bg-white/70'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    {/* Zoom Hint on Hover */}
                                    <div className="absolute bottom-3 left-3 z-10 px-2.5 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 text-xs text-white font-montserrat shadow-lg pointer-events-none">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neon-blue">
                                            <circle cx="11" cy="11" r="8"/>
                                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                                            <line x1="11" y1="8" x2="11" y2="14"/>
                                            <line x1="8" y1="11" x2="14" y2="11"/>
                                        </svg>
                                        <span>Klik untuk memperbesar</span>
                                    </div>

                                    {/* Rating badge — top-right */}
                                    {product.rating && (
                                        <div className="absolute top-4 right-4 z-20 pointer-events-none">
                                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= Math.floor(product.rating ?? 0) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className="text-neon-blue">
                                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                    </svg>
                                                ))}
                                                <span className="font-montserrat font-bold text-xs text-white ml-1">{product.rating?.toFixed(1)} / 5.0</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Product-specific Media (PRG Billing - Demo, JJ & Price List Channel) */}
                                {product.isBillingProduct && product.billingVideos && product.billingVideos.length > 0 && (
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide uppercase opacity-60">
                                                Video Demo &amp; JJ PRG Billing
                                            </h4>
                                            <span className="hidden sm:inline text-[11px] text-neon-blue font-montserrat font-semibold">
                                                Klik video untuk perbesar
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                                            {product.billingVideos.map((vid) => (
                                                <div
                                                    key={vid.label}
                                                    onClick={() => setEnlargedMedia({ type: 'video', src: vid.src, label: vid.label })}
                                                    className="group cursor-pointer relative rounded-xl overflow-hidden bg-dark-900 border border-white/10 aspect-video flex items-center justify-center hover:border-neon-blue/40 transition-all duration-300"
                                                >
                                                    <video
                                                        src={vid.src}
                                                        muted
                                                        autoPlay
                                                        loop
                                                        playsInline
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent group-hover:via-transparent transition-colors pointer-events-none" />
                                                    <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-1.5 sm:px-2 py-0.5 rounded bg-neon-blue/20 border border-neon-blue/40 text-neon-blue text-[9px] sm:text-[10px] font-montserrat font-bold tracking-wider backdrop-blur-md">
                                                        {vid.badge}
                                                    </div>
                                                    <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/50 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="15 3 21 3 21 9" />
                                                            <polyline points="9 21 3 21 3 15" />
                                                            <line x1="21" y1="3" x2="14" y2="10" />
                                                            <line x1="3" y1="21" x2="10" y2="14" />
                                                        </svg>
                                                    </div>
                                                    <div className="absolute inset-x-0 bottom-0 bg-black/60 px-2 sm:px-3 py-1.5 sm:py-2 border-t border-white/5 flex items-center justify-between">
                                                        <span className="text-white font-montserrat font-bold text-[9px] sm:text-[11px] uppercase truncate">{vid.label}</span>
                                                        <span className="hidden sm:inline text-[10px] text-neon-blue font-montserrat font-semibold ml-2 flex-shrink-0">Putar</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {product.isBillingProduct && product.billingPrices && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide uppercase opacity-60">
                                                Price List Channel PRG Billing
                                            </h4>
                                            <span className="text-[11px] text-neon-blue font-montserrat font-semibold">
                                                Maks 16 Channel
                                            </span>
                                        </div>

                                        <div className="rounded-2xl border border-neon-blue/25 bg-white/[0.03] p-4 space-y-2.5">
                                            {product.billingPrices.map((item) => (
                                                <div
                                                    key={item.name}
                                                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-dark-900/70 border border-white/5 hover:border-neon-blue/30 transition-colors"
                                                >
                                                    <div>
                                                        <p className="font-montserrat font-bold text-sm text-white">{item.name}</p>
                                                        {item.subtitle && (
                                                            <p className="text-[11px] text-gray-400 font-inter mt-0.5">{item.subtitle}</p>
                                                        )}
                                                    </div>
                                                    <span className="font-montserrat font-black text-base sm:text-lg text-neon-blue whitespace-nowrap ml-3">
                                                        {item.priceLabel}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Product-specific Media (Tempat Rental PS - Price List) */}
                                {product.isRentalPlace && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-montserrat font-bold text-white text-sm tracking-wide uppercase opacity-60">
                                                Price List Rental
                                            </h4>
                                            <span className="text-[11px] text-neon-blue font-montserrat font-semibold">
                                                Rental Tempat &amp; Rental Keluar
                                            </span>
                                        </div>

                                        {/* Structured Price List Cards matching Poster */}
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            {/* RENTAL TEMPAT */}
                                            {product.onSitePrices && (
                                                <div className="rounded-2xl border border-neon-blue/25 bg-white/[0.03] p-4 space-y-3">
                                                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                                                        <h5 className="font-montserrat font-black text-sm tracking-wider uppercase text-white">
                                                            Rental <span className="text-neon-blue">Tempat</span>
                                                        </h5>
                                                        <span className="text-[10px] font-montserrat font-bold px-2 py-0.5 rounded bg-neon-blue/15 text-neon-blue border border-neon-blue/30">
                                                            PER JAM
                                                        </span>
                                                    </div>
                                                    <div className="space-y-2.5">
                                                        {product.onSitePrices.map((item) => (
                                                            <div
                                                                key={item.name}
                                                                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-dark-900/70 border border-white/5"
                                                            >
                                                                <div>
                                                                    <p className="font-montserrat font-bold text-sm text-white">{item.name}</p>
                                                                    {item.subtitle && (
                                                                        <p className="text-[11px] text-gray-400 font-inter">{item.subtitle}</p>
                                                                    )}
                                                                </div>
                                                                <span className="font-montserrat font-black text-lg text-neon-blue">
                                                                    {item.priceLabel}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* RENTAL KELUAR */}
                                            {product.takeHomePrices && (
                                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                                                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                                                        <h5 className="font-montserrat font-black text-sm tracking-wider uppercase text-white">
                                                            Rental <span className="text-neon-blue">Keluar</span>
                                                        </h5>
                                                        <span className="text-[10px] font-montserrat font-bold px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10">
                                                            HARIAN
                                                        </span>
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        {product.takeHomePrices.map((item) => (
                                                            <div
                                                                key={item.name}
                                                                className="flex items-center justify-between px-3 py-2 rounded-xl bg-dark-900/50 border border-white/5"
                                                            >
                                                                <div>
                                                                    <p className="font-montserrat font-bold text-xs text-white">{item.name}</p>
                                                                    {item.subtitle && (
                                                                        <p className="text-[10px] text-gray-400 font-inter">{item.subtitle}</p>
                                                                    )}
                                                                </div>
                                                                <span className="font-montserrat font-black text-sm text-neon-blue">
                                                                    {item.priceLabel}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Product-specific Media (TV Only) */}
                                {product.id === 'tv-only' && (
                                    <div className="space-y-3">
                                        <h4 className="font-montserrat font-bold text-white text-sm tracking-wide uppercase opacity-60">Pilihan TV</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {[
                                                { label: 'TV Analog', src: tvAnalogImg },
                                                { label: 'TV Android', src: tvAndroidImg }
                                            ].map(item => (
                                                <div
                                                    key={item.label}
                                                    onClick={() => setEnlargedMedia({ type: 'image', src: item.src, label: item.label })}
                                                    className="group cursor-pointer relative rounded-xl overflow-hidden border border-white/10 aspect-video hover:border-neon-blue/40 transition-colors bg-dark-900"
                                                >
                                                    <img src={item.src} alt={item.label} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" />
                                                    <div className="absolute inset-0 bg-black/40 flex items-end p-3">
                                                        <span className="text-white font-montserrat font-bold text-xs">{item.label}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Tabs for PS3, PS4, and Playbox products */}
                                {(product.id === 'ps3-tv' || product.id === 'ps3-only' || product.id === 'ps4-tv' || product.id === 'ps4-only' || product.id.includes('playbox')) && (
                                    <div className="space-y-5">
                                        {/* Main Tabs Navigation */}
                                        <div className="flex items-center gap-4 border-b border-white/5 pb-1">
                                            {[
                                                { id: 'gameplay', label: 'Gameplay' },
                                                { id: 'items', label: 'Kelengkapan' },
                                            ].map(tab => (
                                                <button
                                                    key={tab.id}
                                                    onClick={() => setActiveTab(tab.id as any)}
                                                    className={`pb-3 px-1 text-sm font-montserrat font-bold transition-all relative ${activeTab === tab.id ? 'text-neon-blue' : 'text-gray-500 hover:text-gray-300'}`}
                                                >
                                                    {tab.label}
                                                    {activeTab === tab.id && (
                                                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-blue shadow-[0_0_10px_rgba(0,212,255,0.5)]" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Tab Content: Gameplay */}
                                        {activeTab === 'gameplay' && (
                                            <div className="space-y-4 animate-modal-fade">
                                                {/* Sub-tabs for PS4 Gameplay */}
                                                {(product.id === 'ps4-tv' || product.id === 'ps4-only') && (
                                                    <div className="flex items-center gap-2 p-1 bg-white/5 rounded-xl w-fit border border-white/10">
                                                        {(['offline', 'online'] as const).map(tab => (
                                                            <button
                                                                key={tab}
                                                                onClick={() => setPs4Tab(tab)}
                                                                className={`px-4 py-1.5 rounded-lg text-[10px] font-montserrat font-bold transition-all ${ps4Tab === tab ? 'bg-neon-blue text-white shadow-lg shadow-neon-blue/30' : 'text-gray-400 hover:text-white'}`}
                                                            >
                                                                PS 4 {tab.toUpperCase()}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}

                                                <div className="grid grid-cols-2 gap-3">
                                                    {product.id.includes('playbox') ? (
                                                        /* Playbox Video Gameplay Coming Soon */
                                                        <div className="relative rounded-xl overflow-hidden bg-dark-900/80 border border-white/10 aspect-video flex flex-col items-center justify-center p-4 text-center group">
                                                            <div className="w-10 h-10 rounded-full bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-blue mb-2 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                    <polygon points="5 3 19 12 5 21 5 3" />
                                                                </svg>
                                                            </div>
                                                            <span className="px-2.5 py-0.5 rounded-full bg-neon-blue/20 text-neon-blue text-[10px] font-montserrat font-bold border border-neon-blue/30 tracking-wider mb-1">
                                                                COMING SOON
                                                            </span>
                                                            <span className="text-gray-400 text-[10px] font-inter">Video Gameplay Segera Hadir</span>
                                                        </div>
                                                    ) : (
                                                        /* PS3 & PS4 Gameplay Video */
                                                        <div
                                                            onClick={() => {
                                                                let videoUrl = product.videoUrl;
                                                                if (product.id === 'ps4-tv' || product.id === 'ps4-only') {
                                                                    const variant = product.variants?.find(v => v.name.toLowerCase().includes(ps4Tab));
                                                                    videoUrl = variant?.videoUrl;
                                                                }
                                                                setEnlargedMedia({
                                                                    type: 'video',
                                                                    src: videoUrl || '',
                                                                    label: `Gameplay ${product.name} ${(product.id === 'ps4-tv' || product.id === 'ps4-only') ? (ps4Tab === 'online' ? 'Online' : 'Offline') : ''}`
                                                                });
                                                            }}
                                                            className="group cursor-pointer relative rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-video flex items-center justify-center hover:border-neon-blue/40 transition-colors"
                                                        >
                                                            {(() => {
                                                                let videoUrl = product.videoUrl;
                                                                if (product.id === 'ps4-tv' || product.id === 'ps4-only') {
                                                                    const variant = product.variants?.find(v => v.name.toLowerCase().includes(ps4Tab));
                                                                    videoUrl = variant?.videoUrl;
                                                                }
                                                                return videoUrl ? (
                                                                    <video
                                                                        key={`${product.id}-${ps4Tab}`}
                                                                        src={videoUrl}
                                                                        muted
                                                                        autoPlay
                                                                        loop
                                                                        playsInline
                                                                        className="w-full h-full object-cover"
                                                                    />
                                                                ) : (
                                                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500 group-hover:text-neon-blue transition-colors group-hover:scale-110 transform duration-300">
                                                                        <polygon points="5 3 19 12 5 21 5 3" />
                                                                    </svg>
                                                                );
                                                            })()}
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                                            <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2 border-t border-white/5">
                                                                <span className="text-white font-montserrat font-bold text-[9px] uppercase tracking-wider block text-center">Preview Game</span>
                                                            </div>
                                                            <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                    <polyline points="15 3 21 3 21 9" />
                                                                    <polyline points="9 21 3 21 3 15" />
                                                                    <line x1="21" y1="3" x2="14" y2="10" />
                                                                    <line x1="3" y1="21" x2="10" y2="14" />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* Tab Content: Kelengkapan */}
                                        {activeTab === 'items' && (
                                            <div className="space-y-4 animate-modal-fade">
                                                <div className="grid grid-cols-2 gap-3">
                                                    {product.id.includes('playbox') ? (
                                                        /* Playbox Kelengkapan Image */
                                                        <div
                                                            onClick={() => {
                                                                setEnlargedMedia({
                                                                    type: 'image',
                                                                    src: playboxKelengkapanImg,
                                                                    label: `${product.name} Unit & Kelengkapan`
                                                                });
                                                            }}
                                                            className="cursor-pointer relative rounded-xl overflow-hidden border border-white/10 aspect-video hover:border-neon-blue/40 transition-colors group bg-dark-900"
                                                        >
                                                            <img
                                                                src={playboxKelengkapanImg}
                                                                alt="Kelengkapan Playbox"
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                                            <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2 border-t border-white/5 flex items-center justify-between">
                                                                <span className="text-white font-montserrat font-bold text-[9px] uppercase tracking-wider line-clamp-1">Unit & Kelengkapan</span>
                                                                <span className="text-[9px] text-neon-blue font-bold flex items-center gap-1">
                                                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                                                                    Zoom
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        /* PS3 & PS4 Kelengkapan Image */
                                                        <div
                                                            onClick={() => {
                                                                let itemsImg = ps4Img;
                                                                if (product.id === 'ps4-tv') itemsImg = ps4SetupImg;
                                                                else if (product.id === 'ps3-tv') itemsImg = ps3SetupImg;
                                                                else if (product.id.includes('ps3')) itemsImg = ps3Img;

                                                                setEnlargedMedia({
                                                                    type: 'image',
                                                                    src: itemsImg,
                                                                    label: `${product.name} Unit & Kelengkapan`
                                                                });
                                                            }}
                                                            className="cursor-pointer relative rounded-xl overflow-hidden border border-white/10 aspect-video hover:border-neon-blue/40 transition-colors group"
                                                        >
                                                            <img
                                                                src={
                                                                    product.id === 'ps4-tv' ? ps4SetupImg : 
                                                                    product.id === 'ps3-tv' ? ps3SetupImg :
                                                                    product.id.includes('ps3') ? ps3Img : 
                                                                    ps4Img
                                                                }
                                                                alt="Kelengkapan"
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                            <div className="absolute inset-x-0 bottom-0 bg-black/40 p-2 border-t border-white/5">
                                                                <span className="text-white font-montserrat font-bold text-[9px] uppercase tracking-wider line-clamp-1 block text-center">Unit & Kelengkapan</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Description */}
                                <div className="space-y-4">
                                    <h4 className="font-montserrat font-bold text-white text-sm tracking-wide uppercase opacity-60">Tentang Produk Ini</h4>
                                    {product.billingDetails ? (
                                        <div className="space-y-4">
                                            <div className="rounded-2xl border border-neon-blue/20 bg-white/[0.03] p-4 sm:p-5 space-y-2.5">
                                                <h5 className="font-montserrat font-extrabold text-sm sm:text-base text-white leading-snug">
                                                    {product.billingDetails.headline}
                                                </h5>
                                                <p className="text-gray-300 text-xs sm:text-sm font-inter leading-relaxed">
                                                    {product.billingDetails.summary}
                                                </p>
                                            </div>

                                            <div className="space-y-2.5">
                                                <h5 className="font-montserrat font-bold text-xs sm:text-sm text-neon-blue uppercase tracking-wider">
                                                    {product.billingDetails.featuresTitle}
                                                </h5>
                                                <div className="grid grid-cols-1 gap-2.5">
                                                    {product.billingDetails.features.map((feat, idx) => (
                                                        <div
                                                            key={feat.title}
                                                            className="rounded-xl border border-white/10 bg-dark-900/60 p-3.5 hover:border-neon-blue/30 transition-colors"
                                                        >
                                                            <div className="flex items-start gap-2.5">
                                                                <span className="w-5 h-5 rounded-md bg-neon-blue/15 border border-neon-blue/30 text-neon-blue font-montserrat font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                    {idx + 1}
                                                                </span>
                                                                <div className="space-y-1">
                                                                    <p className="font-montserrat font-bold text-xs sm:text-sm text-white">
                                                                        {feat.title}
                                                                    </p>
                                                                    <p className="text-gray-400 text-xs font-inter leading-relaxed">
                                                                        {feat.description}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-gray-300 text-sm font-inter leading-relaxed">
                                            {product.description}
                                        </p>
                                    )}
                                </div>

                                {/* Trust Badges */}
                                <div className="grid grid-cols-2 gap-3">
                                    {(product.isRentalPlace
                                        ? [
                                            { icon: '✓', text: 'Tempat nyaman & layar lebar' },
                                            { icon: '✓', text: 'Unit PS3 & PS4 siap main' },
                                            { icon: '✓', text: 'Stik terawat & responsif' },
                                            { icon: '✓', text: 'Tersedia Rental Tempat & Keluar' },
                                        ]
                                        : product.isBillingProduct
                                            ? [
                                                { icon: '✓', text: 'Kontrol durasi rental via WiFi' },
                                                { icon: '✓', text: 'Pilihan 4, 8, hingga 16 Channel' },
                                                { icon: '✓', text: 'Mudah dipasang & dioperasikan' },
                                                { icon: '✓', text: 'Cocok untuk usaha rental PS' },
                                            ]
                                            : [
                                                { icon: '✓', text: 'Unit siap pakai' },
                                                { icon: '✓', text: 'Support Kendala' },
                                                { icon: '✓', text: 'Pengiriman langsung ke lokasi' },
                                                { icon: '✓', text: 'Gratis pengiriman tergantung jarak' },
                                            ]
                                    ).map(({ icon, text }) => (
                                        <div key={text} className="flex items-center gap-2 text-xs text-gray-400 font-inter">
                                            <span className="text-neon-blue font-bold">{icon}</span>
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ===== RIGHT COLUMN: Name, Stock, Price, Actions ===== */}
                            <div className="w-full lg:w-[340px] xl:w-[380px] lg:sticky lg:top-8 lg:self-start space-y-5">

                                {/* Product Name */}
                                <div>
                                    <h1 className="font-montserrat font-black text-2xl xl:text-3xl text-white leading-tight mb-2">
                                        {product.name}
                                    </h1>
                                    {product.rating && (
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-0.5">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= Math.floor(product.rating ?? 0) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className="text-neon-blue">
                                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            <span className="text-sm text-gray-400 font-inter">{product.rating.toFixed(1)} / 5.0</span>
                                        </div>
                                    )}
                                </div>

                                {/* Price & Stock Card */}
                                {product.isRentalPlace ? (
                                    <>
                                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                                            {/* Status Row */}
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-500 font-inter uppercase tracking-wider">Status Lokasi</span>
                                                <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 text-xs font-montserrat font-bold rounded-full border border-emerald-500/30">
                                                    Buka Setiap Hari
                                                </span>
                                            </div>

                                            <div className="border-t border-white/5" />

                                            {/* On-Site Rates */}
                                            <div className="space-y-2.5">
                                                <p className="text-xs text-gray-500 font-inter">Tarif Rental Tempat (Per Jam)</p>
                                                <div className="grid grid-cols-2 gap-2.5">
                                                    <div className="rounded-xl bg-dark-900/70 border border-white/10 p-3">
                                                        <p className="text-xs font-montserrat font-bold text-gray-300">PS3 (1 Jam)</p>
                                                        <p className="font-montserrat font-black text-xl text-neon-blue mt-0.5">Rp 4.000</p>
                                                    </div>
                                                    <div className="rounded-xl bg-dark-900/70 border border-white/10 p-3">
                                                        <p className="text-xs font-montserrat font-bold text-gray-300">PS4 (1 Jam)</p>
                                                        <p className="font-montserrat font-black text-xl text-neon-blue mt-0.5">Rp 8.000</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="border-t border-white/5" />

                                            {/* Location & WhatsApp Actions */}
                                            <div className="space-y-3">
                                                {product.locationUrl && (
                                                    <a
                                                        href={product.locationUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full py-3.5 rounded-xl font-montserrat font-bold text-sm text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                                        style={{
                                                            background: 'linear-gradient(135deg, #00d4ff, #0077ff)',
                                                            boxShadow: '0 0 20px rgba(0,212,255,0.35)',
                                                        }}
                                                    >
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                                            <circle cx="12" cy="10" r="3" />
                                                        </svg>
                                                        Buka Lokasi di Google Maps
                                                    </a>
                                                )}

                                                <a
                                                    href="https://wa.me/6282349918631?text=Halo%20PRG%2C%20saya%20ingin%20tanya%20Tempat%20Rental%20PS"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full py-3.5 rounded-xl font-montserrat font-bold text-sm text-white flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300"
                                                >
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-green-400">
                                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                                    </svg>
                                                    Hubungi via WhatsApp
                                                </a>
                                            </div>
                                        </div>

                                        {/* Info Labels - Round Glowing Dots */}
                                        <div className="space-y-2.5">
                                            {[
                                                'Jam buka: 10:00 - 22:00 WITA',
                                                'WhatsApp: 082349918631',
                                                'Instagram: @prgrental | prgrental.id',
                                            ].map((text) => (
                                                <div key={text} className="flex items-center gap-3 text-xs text-gray-400 font-inter">
                                                    <span className="w-2 h-2 rounded-full bg-neon-blue flex-shrink-0 shadow-[0_0_8px_rgba(0,212,255,0.7)]" />
                                                    <span>{text}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                                            {/* Stock Badge Row */}
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-500 font-inter uppercase tracking-wider">Ketersediaan</span>
                                                <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 text-xs font-montserrat font-bold rounded-full border border-emerald-500/30">
                                                    Tersedia
                                                </span>
                                            </div>

                                            <div className="border-t border-white/5" />

                                            {/* Price */}
                                            <div>
                                                <p className="text-xs text-gray-500 font-inter mb-1">
                                                    {product.isBillingProduct ? 'Harga Mulai Dari' : 'Harga Sewa'}
                                                </p>
                                                <div className="flex items-baseline gap-2">
                                                    <span className="font-montserrat font-black text-3xl text-neon-blue">
                                                        Rp {product.price.toLocaleString('id-ID')}
                                                    </span>
                                                    <span className="text-sm text-gray-500 font-inter">
                                                        {product.isBillingProduct ? '/ 4 Channel' : '/ hari'}
                                                    </span>
                                                </div>
                                                {product.hasVariant && (
                                                    <p className="text-[11px] text-neon-blue/70 mt-1.5 font-inter">
                                                        {product.isBillingProduct
                                                            ? '* Tersedia pilihan 4, 8, & 16 Channel (Max)'
                                                            : '* Tersedia pilihan Online / Offline'}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="border-t border-white/5" />

                                            {/* Action Buttons */}
                                            <div className="space-y-3">
                                                {/* Beli / Sewa Sekarang */}
                                                <button
                                                    onClick={handleAddToCart}
                                                    className="w-full py-3.5 rounded-xl font-montserrat font-bold text-sm text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                                    style={{
                                                        background: 'linear-gradient(135deg, #00d4ff, #0077ff)',
                                                        boxShadow: '0 0 20px rgba(0,212,255,0.35)',
                                                    }}
                                                >
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                                        <line x1="3" y1="6" x2="21" y2="6" />
                                                        <path d="M16 10a4 4 0 01-8 0" />
                                                    </svg>
                                                    {product.isBillingProduct ? 'Pesan Sekarang' : 'Sewa Sekarang'}
                                                </button>

                                                {product.isBillingProduct ? (
                                                    <a
                                                        href="https://wa.me/6281527641306?text=Halo%20PRG%2C%20saya%20ingin%20tanya%20produk%20PRG%20BILLING%20WiFi"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full py-3.5 rounded-xl font-montserrat font-bold text-sm text-white flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300"
                                                    >
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-green-400">
                                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                                        </svg>
                                                        Tanya via WhatsApp
                                                    </a>
                                                ) : (
                                                    <button
                                                        onClick={handleAddToCart}
                                                        className="w-full py-3.5 rounded-xl font-montserrat font-bold text-sm text-white flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300"
                                                    >
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <circle cx="9" cy="21" r="1" />
                                                            <circle cx="20" cy="21" r="1" />
                                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                                        </svg>
                                                        Tambah ke Keranjang
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Info Labels - Round Glowing Dots */}
                                        <div className="space-y-2.5">
                                            {(product.isBillingProduct
                                                ? [
                                                    'Mengatur durasi rental PS via WiFi',
                                                    'Pilihan 4 Channel, 8 Channel, & 16 Channel (Max)',
                                                    'Konsultasi & support pemasangan tersedia',
                                                ]
                                                : [
                                                    'Minimal sewa 1 hari',
                                                    'Termasuk kabel & aksesoris lengkap',
                                                    'Unit siap main, langsung bisa digunakan',
                                                ]
                                            ).map((text) => (
                                                <div key={text} className="flex items-center gap-3 text-xs text-gray-400 font-inter">
                                                    <span className="w-2 h-2 rounded-full bg-neon-blue flex-shrink-0 shadow-[0_0_8px_rgba(0,212,255,0.7)]" />
                                                    <span>{text}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {/* Fullscreen Media Lightbox Modal */}
            {enlargedMedia && createPortal(
                <div
                    className="fixed inset-0 z-[160] flex items-center justify-center p-4 sm:p-8 bg-dark-950/95 backdrop-blur-xl transition-all duration-300"
                    style={{
                        opacity: isLightboxAnimating ? 1 : 0,
                        visibility: enlargedMedia ? 'visible' : 'hidden'
                    }}
                    onClick={closeLightbox}
                >
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all hover:scale-105"
                        aria-label="Tutup pratinjau"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>

                    <div
                        className="relative w-full max-w-6xl flex flex-col items-center transition-all duration-300"
                        style={{
                            transform: isLightboxAnimating ? 'scale(1)' : 'scale(0.9)',
                            opacity: isLightboxAnimating ? 1 : 0,
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Title Bar */}
                        <div className="w-full mb-4 text-center">
                            <h3 className="font-montserrat font-black text-xl sm:text-3xl text-white tracking-tight">
                                {enlargedMedia.label}
                            </h3>
                            <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-cyan mx-auto mt-3 rounded-full shadow-[0_0_15px_rgba(0,212,255,0.5)]" />
                        </div>

                        {/* Media Container */}
                        <div className="relative w-fit max-w-full max-h-[78vh] mx-auto flex items-center justify-center rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] glass-card bg-black group">
                            {enlargedMedia.type === 'image' ? (
                                <img
                                    src={enlargedMedia.src}
                                    alt={enlargedMedia.label}
                                    className="block max-w-full max-h-[78vh] w-auto h-auto object-contain"
                                />
                            ) : (
                                <video
                                    src={enlargedMedia.src}
                                    controls
                                    autoPlay
                                    playsInline
                                    className="block max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-3xl"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            )}

                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-neon-blue/30 rounded-tl-3xl pointer-events-none" />
                            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-neon-cyan/30 rounded-br-3xl pointer-events-none" />
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}

/* ========== VARIANT MODAL ========== */

export function VariantModal() {
    const { isVariantOpen, selectedProduct, closeVariantModal, addItem } = useCartStore();
    const [activeVariant, setActiveVariant] = useState<string | null>(null);

    const { isCartOpen } = useCartStore();

    useEffect(() => {
        if (isVariantOpen || isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            // Only clear if no other modal-like element is open
            // This is a bit tricky, but since ProductCard also manages it, 
            // they will coordinate via the body.style.overflow property.
            const anyDetailOpen = document.querySelector('[data-detail-modal="true"]');
            if (!anyDetailOpen) {
                document.body.style.overflow = '';
            }
        }
    }, [isVariantOpen, isCartOpen]);

    if (!isVariantOpen || !selectedProduct) return null;

    const handleSelect = (variant: ProductVariant) => {
        setActiveVariant(variant.id);
    };

    const handleConfirm = () => {
        if (!activeVariant || !selectedProduct) return;
        const variant = selectedProduct.variants?.find((v) => v.id === activeVariant);
        if (variant) {
            addItem(selectedProduct, variant);
        }
        setActiveVariant(null);
        closeVariantModal();
    };

    const handleClose = () => {
        setActiveVariant(null);
        closeVariantModal();
    };

    const variants: ProductVariant[] = selectedProduct.variants ?? [];

    return createPortal(
        <div
            className="fixed inset-0 z-[170] flex items-center justify-center p-4 modal-overlay animate-modal-fade"
            onClick={handleClose}
        >
            <div
                className="relative bg-dark-800 border border-white/10 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl shadow-black/50 animate-modal-scale"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-dark-800/95 backdrop-blur-sm p-5 pb-4 border-b border-white/5 flex items-center justify-between z-10">
                    <div>
                        <h3 className="font-montserrat font-bold text-xl text-white">
                            {selectedProduct.name}
                        </h3>
                        <p className="text-sm text-gray-400 font-inter mt-0.5">
                            Pilih varian yang diinginkan
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        aria-label="Tutup Pilihan Varian"
                        className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Variants */}
                <div className="p-5 space-y-3">
                    {variants.map((variant) => (
                        <button
                            key={variant.id}
                            onClick={() => handleSelect(variant)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${activeVariant === variant.id
                                ? 'border-neon-blue/50 bg-neon-blue/10'
                                : 'border-white/5 bg-dark-700/50 hover:border-white/10 hover:bg-dark-600/50'
                                }`}
                        >
                            <div className="flex items-start justify-between mb-2">
                                <span className="font-montserrat font-bold text-base text-white">
                                    {variant.name}
                                </span>
                                <span
                                    className={`font-montserrat font-bold text-sm px-3 py-1 rounded-lg ${activeVariant === variant.id
                                        ? 'bg-neon-blue/20 text-neon-blue'
                                        : 'price-tag text-neon-blue'
                                        }`}
                                >
                                    Rp {variant.price.toLocaleString('id-ID')}
                                </span>
                            </div>

                            {/* Video Preview */}
                            <div className="mb-2 rounded-lg overflow-hidden bg-dark-900/50 border border-white/5 h-28 flex items-center justify-center relative group/video">
                                {variant.videoUrl ? (
                                    <video
                                        src={variant.videoUrl}
                                        muted
                                        loop
                                        playsInline
                                        autoPlay
                                        className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity"
                                    />
                                ) : variant.cover ? (
                                    <img
                                        src={variant.cover}
                                        alt={variant.name}
                                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                                    />
                                ) : (
                                    <div className="text-center">
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600 mx-auto mb-1">
                                            <polygon points="5 3 19 12 5 21 5 3" />
                                        </svg>
                                        <span className="text-xs text-gray-600 font-inter">Gameplay Preview</span>
                                    </div>
                                )}
                            </div>

                            <p className="text-sm text-gray-400 font-inter leading-relaxed">
                                {variant.description}
                            </p>

                            {/* Radio indicator */}
                            <div className="mt-3 flex items-center gap-2">
                                <div
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${activeVariant === variant.id
                                        ? 'border-neon-blue'
                                        : 'border-gray-600'
                                        }`}
                                >
                                    {activeVariant === variant.id && (
                                        <div className="w-2 h-2 rounded-full bg-neon-blue" />
                                    )}
                                </div>
                                <span className="text-xs text-gray-500 font-inter">
                                    {activeVariant === variant.id ? 'Dipilih' : 'Pilih varian ini'}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Action */}
                <div className="sticky bottom-0 bg-dark-800/95 backdrop-blur-sm p-5 pt-4 border-t border-white/5">
                    <button
                        onClick={handleConfirm}
                        disabled={!activeVariant}
                        className={`w-full btn-neon py-3.5 text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 ${!activeVariant
                            ? 'opacity-40 cursor-not-allowed'
                            : ''
                            }`}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                        </svg>
                        {activeVariant
                            ? 'Tambah ke Keranjang'
                            : 'Pilih Varian Terlebih Dahulu'}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}
