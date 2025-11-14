import React, { useState } from "react";

const sampleProducts = [
  {
    id: 1,
    name: "Chocolate Truffle",
    price: 499,
    stock: "In Stock",
    image: "https://i.pinimg.com/originals/97/3c/e5/973ce57ec196aea09f570db3fcd34044.jpg",
  },
  {
    id: 2,
    name: "Red Velvet Cake",
    price: 599,
    stock: "Out of Stock",
    image: "https://tse4.mm.bing.net/th/id/OIP.uNQZfoh-kjfvsQ_Pn7Ba2QHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    name: "Blueberry Cheesecake",
    price: 699,
    stock: "In Stock",
    image: "https://www.lifeloveandsugar.com/wp-content/uploads/2021/03/Blueberry-Cheesecake4-1024x1536.jpg",
  },
  {
    id: 4,
    name: "Butterscotch Bliss",
    price: 399,
    stock: "In Stock",
    image: "https://creamys.in/wp-content/uploads/2024/09/Boss-Day-Butterscotch-Bliss-Cake-768x767.jpg",
  },{
    id: 5,
    name: "Vanilla Bean Delight",
    price: 349,
    stock: "Out of Stock",
    image: "https://tse2.mm.bing.net/th/id/OIP.ahONIdTKrRVZ175JFSS0ogHaHa?r=0&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3",
  },{
    id: 6,
    name: "Black Forest Royale",
    price: 699,
    stock: "In Stock",
    image: "https://tse3.mm.bing.net/th/id/OIP._4PYBv788fFYDdcvHrdcEwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },

];

const Products = () => {
  const [products, setProducts] = useState(sampleProducts);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };

  return (
    <div className="px-6 py-4">
      {/* Page Heading */}
      <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgba(79,79,79,0.66)] mb-4">
        Product List
      </h1>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 italic">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-[rgba(79,79,79,0.7)] mb-1">
                  {product.name}
                </h2>
                <p className="text-pink-700 font-medium mb-1">₹{product.price}</p>
                <p
                  className={`text-sm mb-3 ${
                    product.stock === "In Stock" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {product.stock}
                </p>
                {/* Removed Edit and Delete buttons */}
              </div>
            </div>
            
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
