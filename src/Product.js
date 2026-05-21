import data from "./Product.json";

function Product() {
  return (
    <div
      style={{display: "grid",gridTemplateColumns: "repeat(4, 1fr)",gap: "20px",padding: "20px",}}>
      {data.map((item) => (
        <div key={item.id}style={{border: "2px solid lightgray",borderRadius: "10px",padding: "15px",textAlign: "center",backgroundColor: "white",width:"250px",height:"450px"}}>
          <img src={item.image}style={{width: "100%",height: "250px",objectFit: "cover",borderRadius: "8px",objectPosition:"top"}}/>
          <h3>{item.name}</h3>
          <h2>{item.price}</h2>
          <p>{item.link}</p>
        </div>
      ))}
    </div>
  );
}

export default Product;