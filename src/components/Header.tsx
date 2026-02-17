import { Link, useLocation } from "react-router"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"
import { Activity, LogIn, LogOut, Menu, X } from "lucide-react"

interface NavLink {
    name: string
    path: string
}

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { authState, signOut } = useAuth()
    const { pathname } = useLocation()

    const isAuthenticated = !!authState.user

    const navLinks: NavLink[] = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Transações", path: "/transacoes" },
    ]

    const handleSignOut = () => {
        signOut()
        setIsOpen(false)
    }

    const toggleMenu = () => {
        setIsOpen(prev => !prev)
    }

    const renderAvatar = () => {
        if (!authState.user) return null

        if (authState.user.photoUrl) {
            return (
                <img
                    src={authState.user.photoUrl}
                    alt={`foto de perfil do(a) ${authState.user.displayName}`}
                    className="h-8 w-8 rounded-full border border-gray-700"
                />
            )
        }

        return (
            <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium">
                {authState.user.displayName?.charAt(0)}
            </div>
        )
    }

    return (
        <header className="bg-gray-900 border-b border-gray-700">
            <div className="container-app">
                <div className="flex justify-between items-center py-4">
                    {/* LOGO */}
                    <Link to="/" className="flex gap-2 text-xl text-primary-500 font-bold">
                        <Activity className="h-6 w-6" />
                        DevBills
                    </Link>

                    {/* MENU DESKTOP */}
                    {isAuthenticated && (
                        <nav className="hidden md:flex space-x-3">
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={
                                        pathname === link.path
                                            ? "text-primary-500 bg-primary-500/10 rounded-md h-10 px-3 py-2"
                                            : "text-gray-400 h-10 px-3 py-2 hover:text-primary-500 hover:bg-primary-500/5 rounded-md"
                                    }
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    )}

                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    {renderAvatar()}
                                    <span className="text-sm font-medium">
                                        {authState.user?.displayName}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    className="hover:text-red-300 hover:bg-red-500 p-2 rounded-full transition-colors"
                                >
                                    <LogOut className="text-gray-300" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-primary-500 text-gray-900 font-semibold px-5 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
                            >
                                <LogIn />
                            </Link>
                        )}
                    </div>

                    {/* BOTÃO MOBILE */}
                    <div className="md:hidden flex items-center">
                        <button
                            type="button"
                            className="text-gray-400 p-2 rounded-lg hover:bg-gray-800 transition-colors"
                            onClick={toggleMenu}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MENU MOBILE */}
            {isOpen && (
                <div className="md:hidden">
                    {isAuthenticated ? (
                        <>
                            <nav className="space-y-1">
                                {navLinks.map(link => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block p-5 rounded-lg ${
                                            pathname === link.path
                                                ? "bg-gray-800 text-primary-500 font-medium"
                                                : "text-gray-400 hover:bg-primary-500/10"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>

                            <div className="flex items-center justify-between p-4 border-t border-gray-700">
                                <div className="flex items-center space-x-2">
                                    {renderAvatar()}
                                    <span>{authState.user?.displayName}</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    className="text-gray-400 hover:text-red-600 p-2 rounded-full hover:bg-red-200 transition-colors"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className="block bg-primary-500 text-gray-800 font-semibold px-5 py-3 rounded-2xl text-center hover:bg-primary-600"
                        >
                            Entrar
                        </Link>
                    )}
                </div>
            )}
        </header>
    )
}

export default Header
