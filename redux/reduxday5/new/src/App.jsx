import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./Redux/UserSlice";

function App() {
  //  GET STATE (useSelector)
  const { users, loading } = useSelector((state) => state.users);

  //  DISPATCH
  const dispatch = useDispatch();

  useEffect(() => {
    console.log(" COMPONENT → DISPATCH CALL");

    //  DISPATCH ASYNC ACTION
    dispatch(fetchUsers());
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Full Redux </h1>

      {loading && <h2>Loading...</h2>}

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default App;