// src/components/DataFetcher.jsx
import React, { useState, useEffect } from 'react';

// Componente funcional DataFetcher para demonstrar requisições HTTP
function DataFetcher() {
  // Estado para armazenar os dados recebidos da API
  const [data, setData] = useState(null);
  // Estado para indicar se a requisição está em andamento
  const [loading, setLoading] = useState(true);
  // Estado para armazenar mensagens de erro, se houver
  const [error, setError] = useState(null);

  // useEffect é usado para executar efeitos colaterais (como requisições HTTP)
  // após a renderização do componente. O array vazio de dependências []
  // garante que a função `fetchData` seja executada apenas uma vez.
  useEffect(() => {
    // Função assíncrona para buscar dados da API.
    // O uso de `async` permite usar `await` dentro dela.
    async function fetchData() {
      try {
        // Define o estado de carregamento como true no início da requisição.
        setLoading(true);
        // Limpa erros anteriores.
        setError(null);

        // Faz a requisição HTTP usando a Fetch API.
        // A API `JSONPlaceholder` é uma excelente opção para testes.
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

        // Verifica se a resposta da rede foi bem-sucedida (status 200-299).
        // Se `response.ok` for falso, significa que houve um erro HTTP.
        if (!response.ok) {
          // Lança um erro customizado para ser capturado pelo bloco `catch`.
          throw new Error(`Erro de rede: ${response.status} ${response.statusText}`);
        }

        // Converte o corpo da resposta para JSON.
        // Isso também é uma operação assíncrona.
        const jsonData = await response.json();

        // Atualiza o estado `data` com os dados recebidos.
        setData(jsonData);

      } catch (err) {
        // Captura e armazena qualquer erro que ocorra durante o fetch ou processamento.
        console.error("Falha ao buscar dados:", err);
        setError(err.message); // Define a mensagem de erro para exibição.
      } finally {
        // O bloco `finally` é executado sempre, independentemente de haver erro ou sucesso.
        // Aqui, garantimos que o estado de carregamento seja definido como false.
        setLoading(false);
      }
    }

    // Chama a função de busca de dados.
    fetchData();
  }, []); // Array de dependências vazio significa que este efeito roda apenas uma vez.

  // --- Lógica de Renderização Condicional ---

  // Exibe uma mensagem de carregamento enquanto os dados estão sendo buscados.
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-xl font-semibold text-gray-700 p-4 rounded-lg shadow-md bg-white">
          Carregando dados...
        </div>
      </div>
    );
  }

  // Exibe uma mensagem de erro se algo der errado durante a requisição.
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-100">
        <div className="text-xl font-bold text-red-700 p-4 rounded-lg shadow-md bg-white border border-red-400">
          Erro: {error}
        </div>
      </div>
    );
  }

  // Se os dados foram carregados com sucesso, exibe-os.
  return (
    <div className="flex flex-col items-center p-8 bg-blue-50 min-h-screen">
      <h2 className="text-3xl font-bold text-blue-800 mb-6">Dados da API</h2>
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full">
        {data ? (
          <>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{data.title}</h3>
            <p className="text-gray-600 mb-4">{data.body}</p>
            <p className="text-sm text-gray-500">ID do Post: {data.id}</p>
            <p className="text-sm text-gray-500">ID do Usuário: {data.userId}</p>
          </>
        ) : (
          <p className="text-gray-600">Nenhum dado encontrado.</p>
        )}
      </div>
    </div>
  );
}

export default DataFetcher;