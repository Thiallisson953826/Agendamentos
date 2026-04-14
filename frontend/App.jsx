import { useEffect, useState } from "react";

const API = "https://SEU-BACKEND.onrender.com";

export default function App() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch(API + "/usuarios").then(r => r.json()).then(setUsuarios);
  }, []);

  return (
    <div>
      <h1>Clínica</h1>
      <p>Total usuários: {usuarios.length}</p>
    </div>
  );
}
