import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <header className="bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">
            🌤️ Consulta CEP e Clima
          </h1>
          <p className="text-sm text-white/90 mt-2 font-medium">
            Consulte endereços e previsão do tempo de forma integrada
          </p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-12 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-sm font-medium">Desenvolvido com ❤️ usando React 19 + TypeScript</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

