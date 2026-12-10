// ---------------------------------------------------------------------------
// UnavailableModal — Non-dismissible blocking modal for /fluya-vital
// ---------------------------------------------------------------------------
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa";
import { FiHome, FiLock } from "react-icons/fi";
import type { IUnavailableModalProps } from "../../interfaces/FluyaVitalInterface";
import BrandLogo from "../shared/BrandLogo";
import styles from "../../screens/FluyaVital.module.css";

const WHATSAPP_URL = import.meta.env.VITE_WHATSAPP_URL;

/**
 * Centered, non-dismissible modal displayed over /fluya-vital when
 * `VITE_FLUYA_VITAL_UNAVAILABLE` is enabled. Directs visitors to contact
 * Vizo Studio via WhatsApp.
 */
export const UnavailableModal: React.FC<IUnavailableModalProps> = ({ isOpen }) => {
    const { t } = useTranslation();

    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="unavailable-modal-title"
                    aria-label={t("FluyaVital.unavailableModal.ariaLabel")}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0b2545]/75 px-4 py-8 backdrop-blur-md"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 16, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.97 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className={`${styles.fvBrand} relative w-full max-w-md rounded-3xl border border-white/70 bg-white p-6 text-center shadow-[0_24px_80px_rgba(11,37,69,0.45)] sm:p-10`}
                    >
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#0b2545] to-[#1e6091] text-white shadow-lg shadow-[#0b2545]/30">
                            <FiLock className="h-9 w-9" aria-hidden="true" />
                        </div>

                        <div className="mt-6 flex justify-center">
                            <BrandLogo
                                className="text-xl sm:text-2xl"
                                brandNameClassName="text-black"
                            />
                        </div>

                        <h2
                            id="unavailable-modal-title"
                            className={`${styles.fvBrand} mt-4 text-3xl font-black leading-tight text-[#0b2545] sm:text-4xl`}
                        >
                            {t("FluyaVital.unavailableModal.title")}
                        </h2>

                        <p className="mt-4 text-base font-light leading-relaxed text-[#1e6091] sm:text-lg">
                            {t("FluyaVital.unavailableModal.description")}
                        </p>

                        <div className="mt-8 flex flex-col gap-3">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-8 py-4 text-base font-bold text-white shadow-lg shadow-whatsapp/35 transition-all duration-200 hover:scale-[1.02] hover:bg-whatsapp-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40 active:scale-95 sm:text-lg"
                            >
                                <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
                                {t("FluyaVital.unavailableModal.whatsappCta")}
                            </a>

                            <Link
                                to="/"
                                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0b2545] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#0b2545]/25 transition-all duration-200 hover:scale-[1.02] hover:bg-[#1e6091] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00b4d8]/40 active:scale-95 sm:text-lg"
                            >
                                <FiHome className="h-5 w-5 shrink-0" aria-hidden="true" />
                                {t("FluyaVital.unavailableModal.homeCta")}
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default UnavailableModal;
