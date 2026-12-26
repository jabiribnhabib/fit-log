import Image from "next/image";
const Footer = () => {
    return (
        <footer className="w-full border-t border-white/10">
            <div className="mx-auto flex max-w-screen-2xl flex-col items-center
            justify-between gap-4 px-6 py-8 sm:flex-row md:px-8">
                <div className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        width={24}
                        height={24}
                        alt="FitLog Logo"
                    />
                    <h2 className="font-heading text-base font-bold tracking-wide text-white">
                        FITLOG
                    </h2>
                </div>
                <p className="font-body text-center text-sm text-gray-500">
                    © 2026 FitLog — Workout Library. Train hard, log honest.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
