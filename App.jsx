
import axios from "axios";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  async function getAllProducts() {
    const response = await axios.get("https://jsonplaceholder.typicode.com/photos");
    // Limit to first 20 products
    setProducts(response.data.slice(0, 20));
  }

  useEffect(() => {
    getAllProducts();
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (products.length === 0) {

    return (
      <h1>
        <Loader size={100} /> Please wait ....
      </h1>
    );
  }

  return (
    <>
      <h1>ALL PRODUCTS</h1>
      <div className="p-10">
        <input
          type="text"
          placeholder="Search products by title or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-5"
        />
        {filteredProducts.length === 0 && searchTerm && (
          <p className="text-center text-gray-500 mt-10">
            No products found matching "{searchTerm}"
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-10">
        {filteredProducts.map((item) => (
          <div
            className=" shadow rounded-2xl p-5"
            key={item.id}
          >
            <Link to={"product/" + item.id}>
              <img
                src={item.image}
                alt=""
                className="h-50"
              />
              <h2 className="text-2xl font-bold my-3 line-clamp-1">
                {item.id}. {item.title}
              </h2>
              <p className="line-clamp-2">{item.description}</p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
