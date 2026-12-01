
Product Design: Calc3D (MVP)


1. Visão Geral e Stack

• Objetivo: Calculadora rápida de precificação de impressão 3D em página única (Single Page Application).
• Stack: React (Vite), Tailwind CSS (para estilização limpa e responsiva) e Lucide React (ícones).
• Persistência: localStorage do navegador (para não precisar de banco de dados no MVP).

2. Layout e Wireframe (Grid de 2 Colunas)

• Header: Logo simples ("Calc3D") à esquerda + Botão discreto "⚙️ Configurações da Máquina" à direita (abre um Modal ou Gaveta lateral).
• Coluna Esquerda (Inputs da Peça - 60% da tela): Formulário limpo onde o usuário digita os dados do fatiador.
• Coluna Direita (Card de Resultado Sticky - 40% da tela): Painel fixo que atualiza o preço em tempo real conforme os números são digitados.

3. Componentes e Campos

A. Modal/Gaveta: Configurações Fixas (Salvo no localStorage)
• Preço do kWh (R$, padrão: 0.95)
• Consumo da Impressora (Watts, padrão: 150)
• Depreciação/Manutenção (R$/hora, padrão: 1.50)
• Valor Hora Manual (R$/hora, padrão: 25.00)
• Taxa de Falha (%, padrão: 10)
• Mini-CRUD de Filamentos: Input para adicionar Nome + Preço do Rolo (1kg) e lista com botão de excluir.
B. Coluna Esquerda: Dados do Orçamento (Inputs Principais)
• Select de Filamento: Puxa os filamentos salvos.
• Peso da Peça: Input numérico em gramas (g).
• Tempo de Impressão: Dois inputs lado a lado (Horas e Minutos).
• Tempo de Pós-processamento: Input numérico em Minutos (limpeza, suportes, embalagem).
• Custos Extras: Input em R$ (ímãs, parafusos, caixa).
• Canal de Venda (Presets rápidos): Botões selecionáveis (Venda Direta 0%, Shopee 20% + R$4, Mercado Livre 16% + R$6, Personalizado).
• Slider de Markup (Lucro): Barra deslizante de 1.5x até 4.0x (padrão 2.5x).
C. Coluna Direita: Resumo Financeiro (Output em Tempo Real)
• Destaque Principal: Preço Final Sugerido em fonte grande (ex: R$ 45,90).
• Sub-destaque: Lucro Líquido Real em R$ e %.
• Breakdown (Lista detalhada):
	• Custo de Material (R$)
	• Energia + Máquina (R$)
	• Mão de Obra + Extras (R$)
	• Reserva de Falha (R$)
	• Taxas de Marketplace (R$)
• Ação: Botão "Copiar Resumo" (copia um texto formatado para enviar ao cliente ou salvar no orçamento).