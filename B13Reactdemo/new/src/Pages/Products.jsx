import { useEffect, useState } from "react";
import Api from "../Services/Api";

function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UI STATES
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    handleFilterSort();
  }, [products, search, sort, minPrice, maxPrice]);

  const fetchProducts = async () => {
    try {
      const res = await Api.get("/products");
      const list = res.data.products || [];
      setProducts(list);
      setFilteredProducts(list);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // 🔍 FILTER + SEARCH + SORT
  const handleFilterSort = () => {
    let temp = [...products];

    // SEARCH
    if (search) {
      temp = temp.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // PRICE FILTER
    if (minPrice) {
      temp = temp.filter((p) => p.offerPrice >= Number(minPrice));
    }

    if (maxPrice) {
      temp = temp.filter((p) => p.offerPrice <= Number(maxPrice));
    }

    // SORT
    if (sort === "low") {
      temp.sort((a, b) => a.offerPrice - b.offerPrice);
    } else if (sort === "high") {
      temp.sort((a, b) => b.offerPrice - a.offerPrice);
    }

    setFilteredProducts(temp);
    setCurrentPage(1); // reset page
  };

  // 📄 PAGINATION LOGIC
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // LOADING
  if (loading) {
    return <p style={{ textAlign: "center", padding: "40px" }}>Loading...</p>;
  }

  // ERROR
  if (error) {
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ padding: "30px", background: "#f5f5f5", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        All Products
      </h2>

      {/*  SEARCH + FILTER + SORT */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* 🧾 EMPTY STATE */}
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products found 😢</p>
      ) : (
        <>
          {/* GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {currentProducts.map((product) => (
              <div
                key={product._id}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "15px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <div style={{ height: "200px", overflow: "hidden" }}>
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                <h3 style={{ marginTop: "10px" }}>{product.name}</h3>

                <p style={{ fontWeight: "bold" }}>
                  Rs. {product.offerPrice}
                </p>

                {product.offerPercentage > 0 && (
                  <p style={{ textDecoration: "line-through", color: "gray" }}>
                    Rs. {product.price}
                  </p>
                )}

                {product.offerPercentage > 0 && (
                  <p style={{ color: "green" }}>
                    {product.offerPercentage}% OFF
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* 📄 PAGINATION UI */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>

            <span style={{ margin: "0 10px" }}>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Products;