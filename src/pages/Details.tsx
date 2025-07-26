import { useParams, useNavigate } from "react-router";

export function Details() {
  const navigate = useNavigate()
  const { id } = useParams();
  return (
    <div>
      <button type="button" onClick={() => navigate(-1)}>
        Voltar
      </button>
      <h1>Detalhes</h1>

      <span>
        ID do produto: <strong>{id}</strong>
      </span>
    </div>
  );
}
