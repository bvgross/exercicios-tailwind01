import { useState } from "react";
import camiseta from "../../../public/img/produtos/img1.png";
import tenis from "../../../public/img/produtos/img2.png";
import mochila from "../../../public/img/produtos/img3.png";
import jaqueta from "../../../public/img/produtos/img4.png";

const products = [
  { id: 1, name: "Camiseta", price: 59.9, category: "Roupas", img: camiseta },
  { id: 2, name: "Tênis", price: 199.9, category: "Calçados", img: tenis },
  { id: 3, name: "Mochila", price: 149.9, category: "Acessórios", img: mochila },
  { id: 4, name: "Jaqueta", price: 299.9, category: "Roupas", img: jaqueta },
];

export const ListaProdutos = () => {
  const [filter, setFilter] = useState("Todos");

  const categories = ["Todos", "Roupas", "Calçados", "Acessórios"];

  const filteredProducts =
    filter === "Todos"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="p-6 bg-gray-200 min-h-screen flex flex-col items-center">
      <div
        className="flex flex-row gap-2 overflow-x-auto"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className="bg-white shadow-md text-gray-900 hover:text-gray-50 hover:bg-cyan-600 hover:cursor-pointer px-4 py-2 rounded-xl transition"
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        className="flex flex-wrap gap-2 mt-8"
      >
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md overflow-hidden p-4"
          >
            <div className="h-50 w-50 overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-150"
              />
            </div>
            <div className="p-4">
              <h3
                className="text-md text-gray-900"
              >
                {p.name}
              </h3>
              <p
                className="text-sm text-gray-700"
              >
                R$ {p.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

