interface TrendingProps {
  name: string;
  price: string;
  image: string;
}

function TrendingCard({ name, price, image }: TrendingProps) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      <div style={{ padding: "15px" }}>
        <h4>{name}</h4>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default TrendingCard;
