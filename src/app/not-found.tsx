import Link from "next/link";

const NotFound = () => {
    return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">

            <h1 className="font-heading text-8xl font-bold text-[#C6FF00]">
                404
            </h1>

            <h2 className="text-2xl font-bold text-white mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-400 mt-3 max-w-md">
                Sorry! The page you are looking for does not exist
                or may have been moved.
            </p>

            <Link
                href="/"
                className="mt-8 rounded-full bg-[#C6FF00] px-7 py-3 font-bold text-black transition hover:bg-[#d9ff66]"
            >
                Back to Home
            </Link>

        </section>
    );
};

export default NotFound;