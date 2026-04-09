import { useEffect, useState, useMemo } from "react";
import { getVeiculos } from "../services/VeiculoService";
import type { Veiculo } from "../types/veiculo";
import { ListaVazia } from "../components/ListaVazia";

export function VeiculosList() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  useEffect(() => {
    getVeiculos().then(setVeiculos);
  }, []);

  const filteredVeiculos = useMemo(() => {
    if (!searchTerm) return veiculos;
    return veiculos.filter(veiculo =>
      veiculo.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      veiculo.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [veiculos, searchTerm]);

  const placeholderSVG = (
    <div className="placeholder">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5">
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <circle cx="8.5" cy="10.5" r="1.5"/>
        <path d="M3 16l4-4 4 4 3-3 4 4"/>
      </svg>
    </div>
  );

  const makeThumb = (file: string, cls: string = 'thumb') => {
    if (!file) return placeholderSVG;

    return (
      <div className={cls}>
        <img
          src={file}
          alt={file}
          onError={(e) => {
            const target = e.target as HTMLElement;
            const placeholder = document.createElement('div');
            placeholder.className = 'placeholder';
            placeholder.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M3 16l4-4 4 4 3-3 4 4"/></svg>`;
            target.parentElement?.replaceWith(placeholder);
          }}
        />
        <span className={cls === 'thumb' ? 'fname' : 'img-tag'}>{file.split('/').pop()}</span>
      </div>
    );
  };

  if (veiculos.length === 0) {
    return <ListaVazia />;
  }

  return (
    <div className="catalogo-container">
      <style>{`
        :root {
          --black: #0a0a0a;
          --white: #f5f2ee;
          --accent: #c8ff00;
          --gray: #1a1a1a;
          --gray-mid: #2e2e2e;
          --gray-light: #555;
          --border: rgba(255,255,255,0.08);
        }

        .catalogo-container {
          background: var(--black);
          color: var(--white);
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
          min-height: 100vh;
        }

        .catalogo-container * {
          box-sizing: border-box;
        }

        /* Header */
        .catalogo-header {
          padding: 3rem 4rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .header-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 8vw, 7rem);
          line-height: 0.9;
          letter-spacing: 0.02em;
          color: var(--white);
        }

        .header-title span {
          color: var(--accent);
        }

        .header-meta {
          text-align: right;
        }

        .header-meta p {
          font-size: 12px;
          color: var(--gray-light);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin: 0;
        }

        .counter {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.5rem;
          color: var(--accent);
          line-height: 1;
        }

        /* Controls */
        .controls {
          padding: 1.5rem 4rem;
          display: flex;
          gap: 1rem;
          align-items: center;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
        }

        .search-wrap {
          flex: 1;
          min-width: 200px;
          position: relative;
        }

        .search-wrap svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray-light);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          background: var(--gray);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 10px 14px 10px 42px;
          color: var(--white);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
        }

        .search-input:focus { border-color: var(--accent); }
        .search-input::placeholder { color: var(--gray-light); }

        .view-btns {
          display: flex;
          gap: 4px;
        }

        .view-btn {
          background: var(--gray);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 8px 10px;
          cursor: pointer;
          color: var(--gray-light);
          transition: all 0.2s;
          display: flex;
          align-items: center;
        }

        .view-btn.active,
        .view-btn:hover {
          background: var(--gray-mid);
          color: var(--accent);
          border-color: var(--accent);
        }

        /* Table view */
        .table-wrap {
          padding: 0 4rem 4rem;
          overflow-x: auto;
        }

        .catalogo-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0;
        }

        .catalogo-table thead th {
          padding: 1rem 1.2rem;
          text-align: left;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gray-light);
          border-bottom: 1px solid var(--border);
          font-weight: 400;
          white-space: nowrap;
        }

        .catalogo-table tbody tr {
          border-bottom: 1px solid var(--border);
          transition: background 0.15s;
          animation: rowIn 0.4s ease both;
        }

        .catalogo-table tbody tr:hover { background: var(--gray); }

        @keyframes rowIn {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .catalogo-table td {
          padding: 0.9rem 1.2rem;
          vertical-align: middle;
          font-size: 14px;
          color: var(--white);
        }

        .model-cell {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.3rem;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .badge {
          display: inline-block;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 2px;
          background: var(--gray-mid);
          color: var(--gray-light);
          border: 1px solid var(--border);
        }

        .img-cell {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .thumb {
          width: 96px;
          height: 60px;
          border-radius: 4px;
          background: var(--gray);
          border: 1px solid var(--border);
          overflow: hidden;
          flex-shrink: 0;
          position: relative;
          cursor: pointer;
          transition: border-color 0.2s, transform 0.2s;
        }

        .thumb:hover {
          border-color: var(--accent);
          transform: scale(1.05);
          z-index: 1;
        }

        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .thumb .placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 4px;
        }

        .thumb .placeholder svg {
          opacity: 0.3;
        }

        .fname {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0,0,0,0.7);
          font-size: 9px;
          padding: 2px 5px;
          color: var(--gray-light);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          opacity: 0;
          transition: opacity 0.15s;
        }

        .thumb:hover .fname {
          opacity: 1;
        }

        /* Grid view */
        .grid-wrap {
          padding: 2rem 4rem 4rem;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1px;
          background: var(--border);
          border-top: 1px solid var(--border);
        }

        .grid-card {
          background: var(--black);
          padding: 1.5rem;
          transition: background 0.15s;
          animation: cardIn 0.4s ease both;
          cursor: default;
        }

        .grid-card:hover {
          background: var(--gray);
        }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .card-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.6rem;
          letter-spacing: 0.04em;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .card-name .n {
          color: var(--accent);
          font-size: 0.8rem;
        }

        .card-imgs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }

        .card-img {
          aspect-ratio: 4/3;
          border-radius: 3px;
          background: var(--gray);
          border: 1px solid var(--border);
          overflow: hidden;
          position: relative;
          transition: border-color 0.2s;
        }

        .card-img:hover {
          border-color: var(--accent);
        }

        .card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .card-img .placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-img .placeholder svg {
          opacity: 0.25;
        }

        .img-tag {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0,0,0,0.75);
          font-size: 9px;
          padding: 2px 5px;
          color: var(--gray-light);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          opacity: 0;
          transition: opacity 0.15s;
        }

        .card-img:hover .img-tag {
          opacity: 1;
        }

        /* Empty state */
        .empty-state {
          text-align: center;
          padding: 5rem 2rem;
          color: var(--gray-light);
          font-size: 14px;
          letter-spacing: 0.06em;
        }

        .hidden {
          display: none !important;
        }

        @media (max-width: 768px) {
          .catalogo-header, .controls, .table-wrap, .grid-wrap {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          .thumb {
            width: 72px;
            height: 46px;
          }
        }
      `}</style>

      {/* Header */}
      <header className="catalogo-header">
        <div className="header-title">
          Catálogo<br/><span>de Veículos</span>
        </div>
        <div className="header-meta">
          <p>Total de modelos</p>
          <div className="counter">{filteredVeiculos.length}</div>
          <p style={{marginTop: '0.5rem'}}>Atualizado 2025</p>
        </div>
      </header>

      {/* Controls */}
      <div className="controls">
        <div className="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Buscar modelo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="view-btns">
          <button
            className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            title="Tabela"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M3 15h18M9 3v18"/>
            </svg>
          </button>
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grade"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className={`table-wrap ${viewMode !== 'table' ? 'hidden' : ''}`}>
        <table className="catalogo-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Modelo</th>
              <th>Imagem 1</th>
              <th>Imagem 2</th>
            </tr>
          </thead>
          <tbody>
            {filteredVeiculos.map((veiculo, index) => (
              <tr key={veiculo.id} style={{animationDelay: `${index * 0.03}s`}}>
                <td style={{color: 'var(--gray-light)', fontSize: '12px'}}>
                  {String(index + 1).padStart(2, '0')}
                </td>
                <td className="model-cell">
                  {veiculo.modelo} <span className="badge">Veículo</span>
                </td>
                <td>
                  <div className="img-cell">
                    {makeThumb(veiculo.fotos?.[0] || '', 'thumb')}
                  </div>
                </td>
                <td>
                  <div className="img-cell">
                    {makeThumb(veiculo.fotos?.[1] || '', 'thumb')}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredVeiculos.length === 0 && (
          <div className="empty-state">Nenhum modelo encontrado.</div>
        )}
      </div>

      {/* Grid View */}
      <div className={`grid-wrap ${viewMode !== 'grid' ? 'hidden' : ''}`}>
        {filteredVeiculos.map((veiculo, index) => (
          <div key={veiculo.id} className="grid-card" style={{animationDelay: `${index * 0.04}s`}}>
            <div className="card-name">
              {veiculo.modelo} <span className="n">Veículo</span>
            </div>
            <div className="card-imgs">
              {makeThumb(veiculo.fotos?.[0] || '', 'card-img')}
              {makeThumb(veiculo.fotos?.[1] || '', 'card-img')}
            </div>
          </div>
        ))}
        {filteredVeiculos.length === 0 && (
          <div className="empty-state">Nenhum modelo encontrado.</div>
        )}
      </div>
    </div>
  );
}