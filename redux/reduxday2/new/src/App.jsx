import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./Redux/CartSlice";

function App() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const handleAdd = () => {
    const product = {
      id: 1,
      name: "Shoes",
      price: 1000
    };

   
    dispatch(addItem(product));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Cart Items</h1>

      <button onClick={handleAdd}>
        Add Item
      </button>

      <h3>Total Items: {items.length}</h3>

      {items.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}
    </div>
  );
}

export default App;