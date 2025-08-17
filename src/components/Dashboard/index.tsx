import { useState } from "react";

export const Dashboard = () => {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? 'dark' : ''}>
      <div
        className="bg-gray-200 dark:bg-gray-900 min-h-screen flex"
      >
        <aside
          className="bg-gray-100 dark:bg-gray-800 dark:text-white pt-15 w-50 px-5"
        >
          <nav>
            <ul className="space-y-4">
              <li>🏠 Home</li>
              <li>📊 Estatísticas</li>
              <li>⚙️ Configurações</li>
            </ul>
          </nav>
        </aside>

        <main
          // TODO: flex-grow, padding
          className="flex-grow p-10"
        >
          <div className="flex justify-between items-center">
            <h1
              className="text-2xl text-gray-900 dark:text-gray-300"
            >
              Dashboard
            </h1>
            <button
              onClick={() => setDark(!dark)}
              // TODO: botão arredondado, padding, cor diferente em dark mode, transição
              className="rounded-full py-2 px-3 bg-gray-300 dark:bg-gray-700 transition"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </div>

          <div
            className="flex flex-col gap-2 mt-5 "
          >
            <div
              className="dark:bg-gray-800 rounded-2xl p-3 max-w-50 dark:text-gray-100 hover:scale-110 transition-transform duration-200"
            >
              Total de vendas: 120
            </div>
            <div className="dark:bg-gray-800 rounded-2xl p-3 max-w-50 dark:text-gray-100 hover:scale-110 transition-transform duration-200">Clientes ativos: 80</div>
            <div className="dark:bg-gray-800 rounded-2xl p-3 max-w-50 dark:text-gray-100 hover:scale-110 transition-transform duration-200">Novos leads: 25</div>
          </div>

          <div className="mt-10">
            <h1
              className="text-2xl text-gray-900 dark:text-gray-300"
            >
              Evolução
            </h1>
            <div className="mt-8 flex gap-2 items-end h-40">
              <div className="w-6 bg-blue-500 h-20 rounded-t-lg animate-pulse"></div>
              <div className="w-6 bg-blue-500 h-35 rounded-t-lg animate-pulse"></div>
              <div className="w-6 bg-blue-500 h-12 rounded-t-lg animate-pulse"></div>
              <div className="w-6 bg-blue-500 h-18 rounded-t-lg animate-pulse"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
