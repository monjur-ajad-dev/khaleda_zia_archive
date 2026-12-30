// components/SaleModal.js
import { useEffect, useRef } from 'react';

const WHATSAPP_NUMBER = '8801830261941';
const DISPLAY_PHONE = '+8801830261941';
const WHATSAPP_MESSAGE = encodeURIComponent(
    'আসসালামু আলাইকুম, আমি এই প্রজেক্ট, ডোমেইন এবং ওয়েবসাইটটি কেনার বিষয়ে বিস্তারিত জানতে চাই।'
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const STORAGE_KEY = 'sale_modal_dismissed';

const SaleModal = ({ forceOpenSignal = 0 }) => {
    const dialogRef = useRef(null);

    const openDialog = () => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;
        dialog.showModal();
    };

    const closeDialog = () => {
        const dialog = dialogRef.current;
        if (!dialog || !dialog.open) return;
        dialog.close();
    };

    // Open automatically on first visit in the session
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        try {
            const dismissed = sessionStorage.getItem(STORAGE_KEY);
            if (!dismissed) {
                const timer = setTimeout(() => {
                    if (!dialog.open) {
                        dialog.showModal();
                    }
                }, 400);
                return () => clearTimeout(timer);
            }
        } catch {
            if (!dialog.open) {
                dialog.showModal();
            }
        }
    }, []);

    // Allow reopening from footer/header trigger
    useEffect(() => {
        if (forceOpenSignal > 0) {
            openDialog();
        }
    }, [forceOpenSignal]);

    // Persist dismissal when closed & provide light-dismiss fallback for browsers without closedBy
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.returnValue = '';
            try {
                sessionStorage.setItem(STORAGE_KEY, '1');
            } catch {
                // Ignore storage errors in restricted contexts
            }
        };

        dialog.addEventListener('close', handleClose);

        // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
        let cleanupFallback = () => {};
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const isOutside = (e) => {
                const rect = dialog.getBoundingClientRect();
                return (
                    e.clientX < rect.left ||
                    e.clientX > rect.right ||
                    e.clientY < rect.top ||
                    e.clientY > rect.bottom
                );
            };
            let pressedOutside = false;
            const onPointerDown = (e) => {
                pressedOutside = isOutside(e);
            };
            const onPointerUp = (e) => {
                if (pressedOutside && isOutside(e)) {
                    dialog.close();
                }
            };
            dialog.addEventListener('pointerdown', onPointerDown);
            dialog.addEventListener('pointerup', onPointerUp);
            cleanupFallback = () => {
                dialog.removeEventListener('pointerdown', onPointerDown);
                dialog.removeEventListener('pointerup', onPointerUp);
            };
        }

        return () => {
            dialog.removeEventListener('close', handleClose);
            cleanupFallback();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            closedby="any"
            aria-labelledby="sale-modal-title"
            className="sale-modal m-auto w-[calc(100%-2rem)] max-w-lg rounded-[32px] border border-gold/30 bg-slate-950 p-0 text-white shadow-[0_25px_80px_rgba(0,0,0,0.75)] backdrop:bg-slate-950/80 backdrop:backdrop-blur-md"
        >
            <div className="relative overflow-hidden p-6 sm:p-8 md:p-10">
                {/* Ambient glow */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gold/15 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-royal-light/25 blur-3xl"></div>

                {/* Top Close Button */}
                <button
                    type="button"
                    onClick={closeDialog}
                    aria-label="পপআপ বন্ধ করুন"
                    className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg font-bold text-slate-300 transition-all hover:border-gold/50 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                    ✕
                </button>

                {/* Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-bold tracking-wide text-gold-light">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>প্রজেক্ট, ডোমেইন ও ওয়েবসাইট বিক্রয়</span>
                </div>

                {/* Heading */}
                <h1
                    id="sale-modal-title"
                    className="mb-4 text-2xl sm:text-3xl font-black leading-snug text-white"
                >
                    এই প্রজেক্ট, ডোমেইন ও ওয়েবসাইটটি{' '}
                    <span className="gold-gradient-text">বিক্রয় করা হবে</span>
                </h1>

                <p className="mb-6 text-sm sm:text-base leading-relaxed text-slate-300">
                    আকর্ষণীয় ডিজাইন, সম্পূর্ণ রেসপন্সিভ লেআউট এবং প্রিমিয়াম ডোমেইনসহ এই পূর্ণাঙ্গ
                    আর্কাইভ ওয়েবসাইট ও সোর্স কোড কিনতে আগ্রহী হলে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।
                </p>

                {/* Highlights */}
                <div className="mb-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-bold">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center text-slate-200">
                        🌐 প্রিমিয়াম ডোমেইন
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center text-slate-200">
                        💻 পূর্ণাঙ্গ সোর্স কোড
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center text-slate-200">
                        📱 ১০০% রেসপন্সিভ UI
                    </div>
                </div>

                {/* Contact Card */}
                <div className="mb-6 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-center sm:text-left">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                            সরাসরি যোগাযোগ (WhatsApp)
                        </span>
                        <span className="text-lg sm:text-xl font-black tracking-wide text-white font-mono">
                            {DISPLAY_PHONE}
                        </span>
                    </div>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        autofocus
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 hover:-translate-y-0.5 no-underline"
                    >
                        <span>💬</span>
                        <span>WhatsApp-এ মেসেজ দিন</span>
                    </a>
                </div>

                {/* Dismiss Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <a
                        href={`tel:${DISPLAY_PHONE}`}
                        className="text-xs font-bold text-slate-400 hover:text-gold transition-colors no-underline"
                    >
                        📞 সরাসরি কল করুন: {DISPLAY_PHONE}
                    </a>
                    <button
                        type="button"
                        onClick={closeDialog}
                        className="w-full sm:w-auto rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-bold text-slate-200 transition-all hover:bg-white/15 hover:text-white cursor-pointer"
                    >
                        বন্ধ করুন এবং ওয়েবসাইট দেখুন →
                    </button>
                </div>
            </div>
        </dialog>
    );
};

export default SaleModal;
