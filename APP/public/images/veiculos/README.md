# 📸 Como Adicionar Imagens dos Veículos

## 📁 Local das Imagens
Coloque suas imagens nesta pasta:
```
/workspaces/PW---3-/APP/public/images/veiculos/
```

## 📋 Nomenclatura dos Arquivos
Use este padrão para os nomes dos arquivos:
- `{modelo}-{numero}.jpg` ou `{modelo}-{numero}.png`
- Exemplos:
  - `corolla-1.jpg`
  - `civic-1.jpg`
  - `ecosport-2.png`

## 🔧 Como Adicionar Imagens

### Opção 1: Upload Manual
1. Baixe/salve suas imagens dos veículos
2. Renomeie seguindo o padrão acima
3. Coloque na pasta `/APP/public/images/veiculos/`

### Opção 2: Via Terminal (Linux/Mac)
```bash
# Navegar para a pasta
cd /workspaces/PW---3-/APP/public/images/veiculos/

# Baixar imagem de exemplo
curl -o corolla-1.jpg "https://via.placeholder.com/400x300?text=Toyota+Corolla"
```

### Opção 3: Imagens Externas
Se preferir usar URLs externas, mantenha no `db.json` como:
```json
"fotos": ["https://exemplo.com/imagem1.jpg", "https://exemplo.com/imagem2.jpg"]
```

## 📊 Lista de Imagens Necessárias

Para cada veículo, você precisa de 2 imagens:

| Veículo | Arquivos Necessários |
|---------|---------------------|
| Corolla | `corolla-1.jpg`, `corolla-2.jpg` |
| Civic | `civic-1.jpg`, `civic-2.jpg` |
| EcoSport | `ecosport-1.jpg`, `ecosport-2.jpg` |
| Onix | `onix-1.jpg`, `onix-2.jpg` |
| Golf | `golf-1.jpg`, `golf-2.jpg` |
| X3 | `x3-1.jpg`, `x3-2.jpg` |
| Classe C | `classe-c-1.jpg`, `classe-c-2.jpg` |
| A3 | `a3-1.jpg`, `a3-2.jpg` |
| Sentra | `sentra-1.jpg`, `sentra-2.jpg` |
| HB20 | `hb20-1.jpg`, `hb20-2.jpg` |
| Hilux | `hilux-1.jpg`, `hilux-2.jpg` |
| HR-V | `hrv-1.jpg`, `hrv-2.jpg` |
| Ranger | `ranger-1.jpg`, `ranger-2.jpg` |
| S10 | `s10-1.jpg`, `s10-2.jpg` |
| Tiguan | `tiguan-1.jpg`, `tiguan-2.jpg` |
| Serie 3 | `serie3-1.jpg`, `serie3-2.jpg` |
| GLC | `glc-1.jpg`, `glc-2.jpg` |
| Q5 | `q5-1.jpg`, `q5-2.jpg` |
| Kicks | `kicks-1.jpg`, `kicks-2.jpg` |
| Creta | `creta-1.jpg`, `creta-2.jpg` |

## 💡 Dicas
- **Formato**: JPG ou PNG
- **Tamanho**: Recomendado 400x300px ou similar
- **Qualidade**: Boa resolução para web
- **Peso**: Mantenha leve (< 500KB por imagem)

## 🚀 Teste
Após adicionar as imagens, execute:
```bash
cd /workspaces/PW---3-/APP
npm run dev
```
E acesse a página de veículos para ver as imagens!