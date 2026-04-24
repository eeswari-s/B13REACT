function Button({text,type="submit"}) {
  return (

      <button 
      type={type}
       style={{padding:"8px 16px",
          marginTop:"10px" ,
          borderRadius: "8px",  
          border: "1px solid transparent",  
          padding: "0.6em 1.2em",
        fontSize:"1em",
         fontWeight: "500",
          fontFamily: "inherit",
           background: "rgb(24, 222, 10)", 
           cursor: "pointer", 
           transition: "border-color 0.25s",
 }}
       >
       {text}
       </button>
  );
}

export default Button
