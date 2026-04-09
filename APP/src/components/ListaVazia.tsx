export function ListaVazia() {
    return (
        <div style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
            border: '2px dashed #ccc'
        }}>
            <h2 style={{ color: '#666', fontSize: '24px', marginBottom: '10px' }}>
                📭 Nenhum Veículo Encontrado
            </h2>
            <p style={{ color: '#999', fontSize: '16px' }}>
                Desculpe, não há veículos disponíveis no momento.
            </p>
            <p style={{ color: '#999', fontSize: '14px', marginTop: '10px' }}>
                Tente pesquisar por outro critério ou volte mais tarde.
            </p>
        </div>
    );
}
