# Limiar de Decisão

Compare os limiares de uma classificação binária e encontre o melhor F1 no conjunto informado.

[**Abrir demonstração**](https://danielbosco5.github.io/limiar-de-decisao/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Informe a probabilidade da classe positiva e o rótulo real, zero ou um, para cada exemplo. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Limiar | 0.65
Melhor F1 | 80%
Amostras | 10

## Como funciona

A varredura ordena as probabilidades e acumula os verdadeiros e falsos positivos. Empates de probabilidade entram juntos. A tabela inclui os cortes observados em ordem de F1 e prioriza o maior limiar em caso de empate. Se não houver positivos reais, o F1 é definido como zero.

A decisão é positiva a partir do limiar, inclusive. Valide o corte escolhido em uma amostra independente.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
