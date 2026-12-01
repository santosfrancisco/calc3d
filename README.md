# Calc3D — Calculadora de Precificação para Impressão 3D

Aplicação web em página única (SPA) para cálculo rápido e em tempo real de orçamentos de impressão 3D, com suporte a **dark mode**, persistência automática no `localStorage`, presets de marketplaces brasileiros e deploy automatizado no GitHub Pages.

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Stack Tecnológica](#stack-tecnológica)
- [Como Funciona o Cálculo](#como-funciona-o-cálculo)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Executando Localmente](#executando-localmente)
- [Configurações Padrão e Persistência](#configurações-padrão-e-persistência)
- [Deploy Automático (GitHub Pages)](#deploy-automático-github-pages)

---

## Funcionalidades

- **Cálculo em Tempo Real**: o painel financeiro à direita atualiza instantaneamente conforme os dados do fatiador são digitados, sem necessidade de botão de calcular.
- **Layout Responsivo em 2 Colunas (60% / 40%)**:
  - **Esquerda (Dados da Peça)**: seleção de filamento, peso em gramas (`g`), tempo de impressão (`h` e `min`), pós-processamento (`min`), custos extras (`R$`), canal de venda e slider de markup (`1.5x` a `4.0x`).
  - **Direita (Resumo Financeiro Sticky)**: destaque para o preço final sugerido, lucro líquido real (`R$` e `%` de margem), barra visual de composição de custos, detalhamento item a item e botão **Copiar Resumo** pronto para enviar ao cliente.
- **Presets de Canal de Venda com Gross-Up**:
  - **Venda Direta**: `0%`
  - **Shopee**: `20% + R$ 4,00`
  - **Mercado Livre**: `16% + R$ 6,00`
  - **Personalizado**: percentual (`%`) e taxa fixa (`R$`) definidos manualmente
- **Gaveta de Configurações da Máquina & Filamentos**:
  - Parâmetros fixos da impressora e operação (kWh, consumo em Watts, depreciação/hora, valor hora manual e taxa de falha).
  - Mini-CRUD de filamentos (adicionar, listar com custo por kg e por grama, excluir e restaurar padrões).
- **Dark Mode**: alternância entre tema claro e escuro no cabeçalho, respeitando a preferência do sistema na primeira visita e persistindo no navegador.

---

## Stack Tecnológica

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| [React](https://react.dev/) | `^19.1.0` | Interface e estado reativo |
| [Vite](https://vite.dev/) | `^6.3.5` | Bundler e servidor de desenvolvimento |
| [Tailwind CSS](https://tailwindcss.com/) | `^4.1.7` | Estilização utilitária e dark mode (`@tailwindcss/vite`) |
| [Lucide React](https://lucide.dev/) | `^0.511.0` | Ícones vetoriais |

---

## Como Funciona o Cálculo

Todas as fórmulas estão implementadas em `src/utils/calculations.js`:

1. **Custo de Material**
   ```text
   Material = (Peso_g / 1000) * Preço_Rolo_1kg
   ```
2. **Energia + Máquina**
   ```text
   Horas_Totais = Horas + (Minutos / 60)
   Energia      = (Watts / 1000) * Horas_Totais * Preço_kWh
   Depreciação  = Horas_Totais * Depreciação_por_Hora
   ```
3. **Mão de Obra + Extras**
   ```text
   Mão_de_Obra = (Minutos_Pós_Processamento / 60) * Valor_Hora_Manual
   Total_Mão_de_Obra_Extras = Mão_de_Obra + Custos_Extras
   ```
4. **Reserva de Falha** (aplicada sobre material, energia e máquina)
   ```text
   Reserva_Falha = (Material + Energia + Depreciação) * (Taxa_de_Falha / 100)
   ```
5. **Custo Total de Produção**
   ```text
   Custo_Produção = Material + Energia + Depreciação + Mão_de_Obra + Custos_Extras + Reserva_Falha
   ```
6. **Preço Final Sugerido (com Gross-Up de Marketplace)**

   Para garantir que o markup escolhido não seja corroído pela comissão do marketplace, o preço final realiza o *gross-up* das taxas sobre o preço de venda:
   ```text
   Receita_Líquida_Alvo = Custo_Produção * Markup
   Preço_Final = (Receita_Líquida_Alvo + Taxa_Fixa) / (1 - Taxa_Percentual / 100)
   Lucro_Líquido_Real = Preço_Final - Taxa_Marketplace - Custo_Produção
   ```
   *(Quando `Custo_Produção` é `0`, o preço final e as taxas permanecem zerados.)*

---

## Estrutura do Projeto

```text
3dpricing-app/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Pipeline de deploy automático para GitHub Pages
├── src/
│   ├── components/
│   │   ├── FinancialSummary.jsx    # Card sticky com resultado em tempo real e cópia de resumo
│   │   ├── Header.jsx              # Cabeçalho com logo, toggle de tema e botão de configurações
│   │   ├── QuoteForm.jsx           # Formulário da peça, canal de venda e slider de markup
│   │   └── SettingsDrawer.jsx      # Gaveta lateral de configurações da máquina e filamentos
│   ├── utils/
│   │   ├── calculations.js         # Regras de cálculo e formatação BRL / percentual
│   │   └── storage.js              # Leitura/gravação no localStorage e valores padrão
│   ├── App.jsx                     # Coordenação de estado e layout principal (60% / 40%)
│   ├── index.css                   # Importação do Tailwind v4, dark mode e estilos do slider
│   └── main.jsx                    # Ponto de entrada React
├── .gitignore
├── index.html
├── package.json
├── PRD.MD                          # Documento de Product Design original
├── vite.config.js                  # Configuração Vite + suporte a VITE_BASE_PATH
└── README.md
```

---

## Executando Localmente

### Pré-requisitos

- **Node.js** `20+` (testado com `v22.22.3`)
- **npm** `10+`

### Passos

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse a URL exibida no terminal (normalmente `http://localhost:5173`).

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor Vite em modo desenvolvimento |
| `npm run build` | Gera o bundle de produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza localmente o build gerado em `dist/` |

---

## Configurações Padrão e Persistência

Os dados são salvos automaticamente no `localStorage` do navegador usando as seguintes chaves:

- `calc3d_machine_settings`:
  - Preço do kWh: `R$ 0,95`
  - Consumo da impressora: `150 W`
  - Depreciação/Manutenção: `R$ 1,50 / hora`
  - Valor Hora Manual: `R$ 25,00 / hora`
  - Taxa de Falha: `10%`
- `calc3d_filaments`:
  - `PLA Standard` — `R$ 110,00 / kg`
  - `PETG` — `R$ 125,00 / kg`
  - `ABS` — `R$ 120,00 / kg`
  - `TPU Flex` — `R$ 160,00 / kg`
- `calc3d_theme`: `'light'` ou `'dark'`

---

## Deploy Automático (GitHub Pages)

O workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) publica a aplicação automaticamente no **GitHub Pages** a cada `push` na branch `main` (ou manualmente via **Actions → Run workflow**).

Para ativar no seu repositório:

1. Envie o projeto para a branch `main` no GitHub:
   ```bash
   git init -b main
   git add .
   git commit -m "chore: initial commit"
   git remote add origin <URL_DO_SEU_REPOSITORIO>
   git push -u origin main
   ```
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.

A partir daí, cada push em `main` executará o build com o `base` configurado automaticamente para o endereço do repositório e publicará a versão atualizada.
