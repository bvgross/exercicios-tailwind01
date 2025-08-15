import fotoPerfil from '../../assets/pictures/_DSC0089-square.jpg';

export const CardPerfil = () => {
  return (
    <div
      className="bg-gray-200 min-h-screen flex justify-center items-center"
    >
      <div
        className="bg-white rounded-lg shadow-lg w-full max-w-sm sm:w-86 p-6 transition hover:shadow-xl duration-300 flex flex-col items-center"
      >
        <img
          src={fotoPerfil}
          alt="Foto de perfil"
          className="rounded-full w-24 h-24 mb-4 border border-gray-300"
        />
        <h2 className="text-x1 font-semibold text-gray-800 mb-3">
          Bruno Gross
        </h2>
        <p
          className="text-sm text-gray-500 text-center"
        >
          Desenvolvedor Fullstack apaixonado por tecnologia e arte
        </p>
        <div
          className="text-sm flex flex-row gap-4 mt-6"
        >
          <button
            className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition"
          >
            Seguir
          </button>
          <button
            className="border-1 border-gray-300 text-gray-600 py-2 px-4 rounded-lg hover:bg-gray-100 transition"
          >
            Mensagem
          </button>
        </div>
      </div>
    </div>
  );
}
