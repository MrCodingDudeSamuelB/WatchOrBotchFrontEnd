import { Link, Outlet } from "react-router";

export default function Layout() {
    return (
        <div className="flex min-h-screen flex-col text-neutral-800 [background-image:radial-gradient(rgba(153,27,27,0.12)_1.5px,transparent_1.5px),linear-gradient(to_bottom,#fcf2e4,#deb887)] [background-size:24px_24px,100%_100%]">
            <header className="bg-stone-900 text-amber-100 shadow-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4">
                    <Link to="/" className="text-2xl font-bold">WatchOrBotch</Link>
                    <nav>
                        <Link to="/" className="hover:text-amber-400">Movies</Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="bg-stone-900 py-4 text-center text-sm text-amber-100">
                © {new Date().getFullYear()} WatchOrBotch
            </footer>
        </div>
    );
}