 // pages/index.js
export default function Home() {
  return (
    <div style={{ backgroundColor: "lightyellow", minHeight: "100vh", padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "darkblue" }}>Shrome Motorbike</h1>
      <p>
        Shrome Motorbike is fast, stylish, and comfortable. Perfect for city rides and long trips.
      </p>
      <ul>
        <li>Powerful Engine</li>
        <li>LED Lights</li>
        <li>Digital Dashboard</li>
      </ul>
      <button style={{ padding: "10px", backgroundColor: "red", color: "white", border: "none", cursor: "pointer" }}>
        Learn More
      </button>
    </div>
  );
}
