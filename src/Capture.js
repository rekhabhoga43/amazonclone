import data from "./Capture.json";

function Capture() {
  return (
    <div
      style={{display: "grid",gridTemplateColumns: "repeat(4, 1fr)",gap: "20px",padding: "20px",}}>
      {data.map((item) => (
        <div key={item.id} style={{border: "2px solid lightgray",padding: "10px",borderRadius: "10px",textAlign: "center",backgroundColor: "white",}}>
          <img src={item.image} style={{width: "100%",height: "250px",objectFit: "cover",borderRadius: "8px",objectPosition: "top"}}/>
        </div>
      ))}
    </div>
  );
}

export default Capture;