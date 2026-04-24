import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const styles = {
    navbar: {
      background: "linear-gradient(90deg, #111827, #1f2937)",
      padding: "15px 0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      color: "#fff",
      fontSize: "22px",
      fontWeight: "bold",
      letterSpacing: "1px",
      cursor: "pointer",
    },
    navLinks: {
      display: "flex",
      gap: "25px",
    },
    link: {
      textDecoration: "none",
      color: "#d1d5db",
      fontSize: "15px",
      fontWeight: "500",
      transition: "0.3s ease",
    },
    activeLink: {
      color: "#3b82f6",
      borderBottom: "2px solid #3b82f6",
      paddingBottom: "4px",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <h2 style={styles.logo}>JustBuy</h2>

        <div style={styles.navLinks}>
          <Link
            to="/"
            style={{
              ...styles.link,
              ...(location.pathname === "/" ? styles.activeLink : {}),
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              ...styles.link,
              ...(location.pathname === "/register"
                ? styles.activeLink
                : {}),
            }}
          >
            Register
          </Link>

          <Link
            to="/products"
            style={{
              ...styles.link,
              ...(location.pathname === "/products"
                ? styles.activeLink
                : {}),
            }}
          >
            Products
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;