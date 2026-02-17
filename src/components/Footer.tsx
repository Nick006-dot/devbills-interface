

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gray-800 border-gray-700 py-4">
            <div className="container-app">
                <p className="text-sm text-gray-400 text-center">DevBills © {currentYear} — Desenvolvido com React, TypeScript e Tailwind CSS por <strong>Nickolas Sales</strong>.{" "}
                </p>
            </div>
        </footer>
    )
}

export default Footer