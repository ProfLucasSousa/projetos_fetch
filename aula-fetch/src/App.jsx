// src/App.jsx
import './index.css'; // Importe o CSS global (ou App.css) para que o Tailwind funcione
import DataFetcher from './components/DataFetcher'; // Importe o novo componente

function App() {
  return (
    <div className="App">
      <h1 className="text-4xl font-extrabold text-center py-8 bg-blue-600 text-white shadow-lg">
        Aula: Requisições HTTP em React
      </h1>
      {/* Renderiza o componente que faz a requisição */}
      <DataFetcher />
    </div>
  );
}

export default App;