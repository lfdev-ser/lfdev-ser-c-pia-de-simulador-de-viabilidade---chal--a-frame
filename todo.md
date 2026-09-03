# Ajuste de preços e custo da parede cinza

- [x] Auditar o modelo atual de preços, quantidades, rendimentos e custo por m².
- [x] Cadastrar os produtos fornecidos pelo usuário com preço, unidade, quantidade inicial e rendimento editável.
- [x] Separar acabamento interno, acabamento externo e materiais complementares no modelo de dados.
- [x] Persistir os preços e rendimentos editados no localStorage sem perder compatibilidade com configurações antigas.
- [x] Recalcular o custo por m² da parede cinza usando somente EPS, concreto, aço e acabamentos interno/externo.
- [x] Exibir a composição do custo por m² e sinalizar itens sem rendimento informado, sem inventar cobertura.
- [x] Integrar o novo cálculo ao comparador e aos relatórios PDF.
- [x] Validar a fórmula do exemplo 3,50 × 5,00 × 3,60 e deixar a atualização de preços disponível na interface.
- [ ] Salvar checkpoint final após validação.

## Premissas confirmadas

- Forma EPS: 1,25 m × 0,40 m.
- Concreto: 72 litros por m² de parede.
- Aço: aproximadamente 5 kg por m² de parede.
- Cada unidade de acabamento deve ter preço e rendimento configuráveis pelo usuário.
- Não será assumido rendimento por unidade enquanto ele não for informado.

## Produtos fornecidos

- ICFlex Externo Verde — R$ 102,00/un — quantidade inicial 31.
- ICFlex Interno Laranja — R$ 102,00/un — quantidade inicial 28.
- ICFibra Metro — R$ 6,20/un — quantidade inicial 300 — acréscimo informado 6,50%.
- ICFLEX Datec — R$ 69,00/un — quantidade inicial 0.
- ICFbond Balde — R$ 48,00/un — quantidade inicial 1.
- AquaICF Balde 20 kg — R$ 434,00/un — quantidade inicial 2 — acréscimo informado 3,25%.
- ICFixa ACIII — R$ 24,90/un — quantidade inicial 9.
- ICFixa Ultra 8 em 1 — R$ 18,90/un — quantidade inicial 18.
- ICFixa ACIII Branca — R$ 35,00/un — quantidade inicial 0.
- ICFixa PL 8 em 1 Branca — R$ 28,90/un — quantidade inicial 0.

## Decisão de cálculo

O custo por m² da parede cinza será apresentado com os componentes diretamente identificáveis: EPS, concreto, aço, acabamento externo e acabamento interno. Materiais complementares permanecerão editáveis e disponíveis no orçamento geral, mas não serão incluídos silenciosamente no indicador de parede cinza sem uma regra de consumo por m² definida.
