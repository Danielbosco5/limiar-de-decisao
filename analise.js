'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function analisar({amostras}) {
  const pares = lista(amostras,'Amostras',30000).slice();
  exigir(pares.every(p => Array.isArray(p) && p.length === 2 && Number.isFinite(p[0]) && p[0] >= 0
    && p[0] <= 1 && [0,1].includes(p[1])), 'Use pares de probabilidade e rótulo binário.');
  pares.sort((a,b) => b[0] - a[0]);
  const positivos = pares.reduce((s,p) => s + p[1],0);
  let acertos = 0;
  const cortes = [];
  pares.forEach(([limiar,real],i) => {
    acertos += real;
    if (pares[i + 1]?.[0] === limiar) return;
    const total = i + 1;
    cortes.push({limiar,precisao:acertos / total, recall:acertos / (positivos || 1),
      f1:2 * acertos / (positivos + total), fp:total - acertos, fn:positivos - acertos});
  });
  cortes.sort((a,b) => b.f1 - a.f1 || b.limiar - a.limiar);
  return {
    indicadores:[['Limiar',cortes[0].limiar],['Melhor F1',porcentagem(cortes[0].f1)],['Amostras',pares.length]],
    barras:cortes.slice(0,5).map(c => ['≥ ' + c.limiar,c.f1,porcentagem(c.f1)]),
    colunas:['Limiar','Precisão','Recall','F1','FP','FN'],
    linhas:cortes.map(c => [c.limiar,porcentagem(c.precisao),porcentagem(c.recall),porcentagem(c.f1),c.fp,c.fn])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
