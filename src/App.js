import "./App.css";

export default function App() {
  const name = "Akash";
  const currDate = new Date().getFullYear();
  return (
    <div>
      <p>Created by {name}</p>
      <p>Copyright {currDate}</p>
      <p></p>
    </div>
  );
}
