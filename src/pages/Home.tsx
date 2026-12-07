import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import ProductCard, { VariantModal } from '../components/ProductCatalog';
import ContactSection from '../components/ContactSection';
import type { Product } from '../types';

// Asset Imports (.webp optimized)
import tvOnlyImg from '../assets/TV ONLY LANDSCAPE.webp';
import tvAnalogImg from '../assets/TV ANALOG.webp';
import tvAndroidVideo from '../assets/TV ANDROID.mp4';
import ps3TvImg from '../assets/PS3 DAN TV LANDSCAPE.webp';
import ps3Video from '../assets/PS 3.mp4';
import ps3OnlyImg from '../assets/PS 3 ONLY LANDSCAPE.webp';
import ps4TvImg from '../assets/PS4 DAN TV LANDSCAPE.webp';
import ps4OfflineVideo from '../assets/PS 4 OFFLINE.mp4';
import ps4OnlineVideo from '../assets/PS 4 ONLINE.mp4';
import ps4OnlyImg from '../assets/PS4 ONLY LANDSCAPE.webp';
import playboxImg from '../assets/PLAYBOX.webp';
import ps5Img from '../assets/PS5.webp';
import tempatRentalImg from '../assets/tempat-rental-ps.jpg';
import pricelistRentalImg from '../assets/pricelist-rental.jpg';
import prgBillingVideo from '../assets/prg-billing-intro.mp4';
import prgBillingDemoVideo from '../assets/prg-billing-demo.mp4';
import prgBillingJjVideo from '../assets/prg-billing-jj.mp4';

const products: Product[] = [
    {
        id: 'tv-only',
        name: 'TV Only',
        price: 60000,
        cover: tvOnlyImg,
        description: 'Sewa TV saja, cocok untuk yang sudah punya PS atau nonton film, nonton bola',
        rating: 4.8,
        hasVariant: true,
        variants: [
            {
                id: 'tv-analog',
                name: 'TV Analog',
                price: 60000,
                description: 'TV LED standar Cocok Mengunakan Set top box',
                cover: tvAnalogImg,
            },
            {
                id: 'tv-android',
                name: 'TV Android',
                price: 60000,
                description: 'Smart TV Android dengan fitur lengkap, bisa YouTube dan Netflix.',
                videoUrl: tvAndroidVideo,
            }
        ]
    },
    {
        id: 'ps3-tv',
        name: 'PS 3 + TV',
        price: 80000,
        cover: ps3TvImg,
        videoUrl: ps3Video,
        description: ' PS3 dengan TV dan stik di berikan 4, cocok bermain dengan teman/keluarga di rumah',
        rating: 5.0,
    },
    {
        id: 'ps3-only',
        name: 'PS 3 Only',
        price: 65000,
        cover: ps3OnlyImg,
        videoUrl: ps3Video,
        description: 'PS3 saja dan stik di berikan 4, tanpa TV. Cocok jika kamu sudah punya monitor atau TV sendiri.',
        rating: 4.9,
    },
    {
        id: 'ps4-tv',
        name: 'PS 4 + TV',
        price: 135000,
        cover: ps4TvImg,
        description: 'PS4 dengan TV dan . Tersedia pilihan offline dan online. Kamu menyesuaikan dengan kebutuhanmu.',
        hasVariant: true,
        rating: 5.0,
        variants: [
            {
                id: 'ps4-tv-offline',
                name: 'PS 4 OFFLINE + TV',
                price: 135000,
                videoUrl: ps4OfflineVideo,
                description: 'Main game offline tanpa internet. Cocok untuk single player dan co-op lokal. Nikmati game-game populer tanpa perlu koneksi internet.',
            },
            {
                id: 'ps4-tv-online',
                name: 'PS 4 ONLINE + TV',
                price: 135000,
                videoUrl: ps4OnlineVideo,
                description: 'Main game online dengan pemain lain dari seluruh dunia. Membutuhkan koneksi internet yang stabil untuk bermain secara online player.',
            },
        ],
    },
    {
        id: 'ps4-only',
        name: 'PS 4 Only',
        price: 100000,
        cover: ps4OnlyImg,
        description: 'PS4 saja tanpa TV dan stik di berikan 3 . Tersedia pilihan offline dan online. Kamu menyesuaikan dengan kebutuhanmu.',
        hasVariant: true,
        rating: 4.9,
        variants: [
            {
                id: 'ps4-only-offline',
                name: 'PS 4 OFFLINE (ONLY)',
                price: 100000,
                videoUrl: ps4OfflineVideo,
                description: 'Main game offline tanpa internet. Cocok untuk single player dan co-op lokal.',
            },
            {
                id: 'ps4-only-online',
                name: 'PS 4 ONLINE (ONLY)',
                price: 100000,
                videoUrl: ps4OnlineVideo,
                description: 'Main game online dengan pemain lain. Membutuhkan koneksi internet yang stabil untuk bermain secara online player.',
            },
        ],
    },
    {
        id: 'playbox-ps3',
        name: 'Playbox PS3',
        price: 100000,
        cover: playboxImg,
        description: 'Paket Playbox PS3 all-in-one praktis & portable dengan layar monitor HD 27 inchi, stik PS3, dan koleksi game seru. Tinggal colok listrik langsung main di mana saja!',
        rating: 4.9,
    },
    {
        id: 'playbox-ps4',
        name: 'Playbox PS4',
        price: 150000,
        cover: playboxImg,
        description: 'Paket Playbox PS4 all-in-one praktis & portable dengan layar monitor HD 27 inchi, stik PS4, dan ratusan game populer. Tinggal colok listrik langsung main di mana saja!',
        rating: 5.0,
    },
    {
        id: 'tempat-rental-ps',
        name: 'Tempat Rental PS',
        price: 4000,
        priceUnit: '/jam',
        cover: tempatRentalImg,
        priceListImage: pricelistRentalImg,
        locationUrl: 'https://maps.app.goo.gl/E9vF93es6LroUej56',
        description: 'Nikmati keseruan bermain PlayStation 3 & PlayStation 4 langsung di tempat kami yang nyaman dengan TV layar lebar, stik terawat, dan pilihan game lengkap. Tersedia juga paket Rental Keluar untuk dibawa pulang.',
        rating: 5.0,
        isRentalPlace: true,
        onSitePrices: [
            { name: 'PS3', subtitle: '1 Jam', priceLabel: '4RB' },
            { name: 'PS4', subtitle: '1 Jam', priceLabel: '8RB' },
        ],
        takeHomePrices: [
            { name: 'PS3 ONLY', priceLabel: '65RB' },
            { name: 'PS3 + TV', priceLabel: '80RB' },
            { name: 'PS4 ONLY', priceLabel: '100RB' },
            { name: 'PS4 + TV', priceLabel: '135RB' },
            { name: 'PLAYBOX PS3', subtitle: 'Monitor 27 Inchi', priceLabel: '100RB' },
            { name: 'PLAYBOX PS4', subtitle: 'Monitor 27 Inchi', priceLabel: '150RB' },
        ],
    },
    {
        id: 'prg-billing',
        name: 'PRG BILLING',
        price: 700000,
        priceLabel: 'Mulai Dari',
        priceUnit: '/ 4 Ch',
        cover: '',
        coverVideo: prgBillingVideo,
        videoUrl: prgBillingVideo,
        description: 'PRG BILLING adalah aplikasi manajemen dan smart billing khusus usaha rental PlayStation (PS3 / PS4 / PS5) yang dirancang agar operasional rental berjalan otomatis, rapi, anti-bocor, dan transparan.',
        billingDetails: {
            headline: 'PRG BILLING — Sistem Smart Billing & Manajemen Rental PlayStation Modern',
            summary: 'PRG BILLING adalah aplikasi manajemen dan smart billing khusus usaha rental PlayStation (PS3 / PS4 / PS5) yang dirancang agar operasional rental berjalan otomatis, rapi, anti-bocor, dan transparan. Seluruh aktivitas kasir hingga laporan omset tersinkronisasi secara real-time melalui cloud, sehingga pemilik usaha dapat memantau kondisi rental kapan saja dari laptop maupun HP meski berada di luar lokasi.',
            featuresTitle: 'Keunggulan & Fitur Utama',
            features: [
                {
                    title: 'Dashboard Billing Real-Time',
                    description: 'Pantau seluruh unit/meja (Tersedia, Sedang Main, Have Fun, hingga Waktu Simpan) lengkap dengan timer hitung mundur akurat, tambah/kurangi durasi, pindah meja, serta perhitungan biaya sewa dan stik tambahan otomatis.',
                },
                {
                    title: 'Kontrol TV & PS Otomatis (ESP8266 Relay) + Notifikasi Suara',
                    description: 'Klik Mulai Sewa TV & PS langsung menyala. Sistem memberi pengumuman suara otomatis saat sisa waktu 5 menit dan 1 menit, lalu memutus listrik otomatis begitu waktu habis.',
                },
                {
                    title: 'POS Snack & Minuman Terintegrasi',
                    description: 'Kelola penjualan makanan, minuman, dan kopi lengkap dengan stok otomatis. Transaksi snack bisa langsung digabung ke tagihan meja atau dibayar terpisah.',
                },
                {
                    title: 'Catatan Booking & Antrean',
                    description: 'Reservasi pelanggan tercatat rapi tanpa perlu tulis manual, cukup 1 klik Mulai Main saat pelanggan datang.',
                },
                {
                    title: 'Simpan Waktu Pemain',
                    description: 'Sisa waktu main pelanggan yang jeda atau pulang sementara dapat disimpan sebagai tiket dan dimuat kembali ke meja kapan saja.',
                },
                {
                    title: 'Pembayaran Cash & QRIS + Laporan Analitik Real-Time',
                    description: 'Dilengkapi grafik pendapatan sewa & snack, progres target harian, pencatatan pengeluaran, perhitungan terima bersih, hingga rekap shift & cetak laporan yang langsung tersinkron antara kasir dan admin/owner.',
                },
            ],
        },
        rating: 5.0,
        isBillingProduct: true,
        hasVariant: true,
        billingPrices: [
            { name: '4 Channel', subtitle: 'Kontrol hingga 4 TV / PS via WiFi', priceLabel: 'Rp 700.000' },
            { name: '8 Channel', subtitle: '2x kapasitas dari 4 Channel', priceLabel: 'Rp 1.400.000' },
            { name: '16 Channel (Max)', subtitle: 'Kapasitas maksimal hingga 16 TV / PS', priceLabel: 'Rp 2.800.000' },
        ],
        billingVideos: [
            { label: 'ANIMASI DEMO PRG BILLING', badge: 'DEMO', src: prgBillingDemoVideo },
            { label: 'VIDEO JJ PRG BILLING', badge: 'JJ', src: prgBillingJjVideo },
        ],
        variants: [
            {
                id: 'prg-billing-4ch',
                name: '4 Channel',
                price: 700000,
                videoUrl: prgBillingVideo,
                description: 'Box billing WiFi kapasitas 4 Channel untuk mengatur durasi hingga 4 unit TV/PS.',
            },
            {
                id: 'prg-billing-8ch',
                name: '8 Channel',
                price: 1400000,
                videoUrl: prgBillingVideo,
                description: 'Box billing WiFi kapasitas 8 Channel (2x dari 4 Channel) untuk mengatur durasi hingga 8 unit TV/PS.',
            },
            {
                id: 'prg-billing-16ch',
                name: '16 Channel (Max)',
                price: 2800000,
                videoUrl: prgBillingVideo,
                description: 'Box billing WiFi kapasitas maksimal 16 Channel untuk mengatur durasi hingga 16 unit TV/PS.',
            },
        ],
    },
    {
        id: 'ps5',
        name: 'PS 5',
        price: 0,
        cover: ps5Img,
        description: 'Segera hadir! PlayStation 5.',
        comingSoon: true,
        rating: 1.0,
    },
];

export default function Home() {
    return (
        <>
            <HeroSection />

            {/* Info Section - Product Catalog */}
            <section id="info" className="relative py-20 sm:py-28">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900" />

                <div className="absolute top-1/4 right-0 w-72 h-72 bg-neon-cyan/3 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-neon-blue/3 rounded-full blur-[120px]" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Section Header */}
                    <div className="text-center mb-14">
                        <span className="inline-block text-xs font-montserrat font-semibold tracking-[0.3em] uppercase text-neon-blue/70 mb-3">
                            Produk Rental
                        </span>
                        <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
                            Pilih <span className="gradient-text">Produk</span> Rental
                        </h2>
                        <p className="text-gray-400 font-inter text-base sm:text-lg max-w-xl mx-auto">
                            Tersedia berbagai paket rental PlayStation mulai dari TV, PS3, PS4, dan Playbox Portable.
                            Semua harga sudah termasuk perlengkapan lainnya.
                        </p>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            <ContactSection />
            <VariantModal />
        </>
    );
}
