import type {Veiculo} from '../types/veiculo';

interface Props {
  veiculo: Veiculo;
}

export function VeiculoCard({ veiculo }: Props) {
    return (
        <div style={{border: '1px solid black', padding: '10px', marginBottom: '10px'}}>
            {veiculo.fotos && veiculo.fotos.length > 0 && (
                <img 
                    src={veiculo.fotos[0]} 
                    alt={veiculo.modelo}
                    style={{width: '100%', maxHeight: '300px', objectFit: 'cover', marginBottom: '10px'}}
                />
            )}
            
            <h2>{veiculo.modelo}</h2>
            <p>{veiculo.descricao}</p>

            <p>
            Fabricante ID: {veiculo.Fabricantes_id}
            </p>

            <p>
            Ano: {veiculo.ano} / {veiculo.ano_modelo}
            </p>

            <strong>Valor: R$ {veiculo.valor.toLocaleString('pt-BR', { 
                style: 'currency',
                currency: 'BRL',
             })}    </strong>
        </div>
        );
}
