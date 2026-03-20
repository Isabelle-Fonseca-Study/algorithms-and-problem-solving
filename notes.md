# Técnicas e Conceitos Aprendidos

Este arquivo reúne conceitos importantes aprendidos durante a resolução de problemas de algoritmos.

---

## Fenwick Tree (Binary Indexed Tree)

### Para que serve
Estrutura de dados usada para:
- Soma de prefixo eficiente
- Atualizações rápidas em arrays

### Complexidade
- Update: O(log n)
- Query: O(log n)

### Quando usar
- Quando precisa calcular soma de intervalos dinamicamente
- Quando há muitas atualizações e consultas
- Problemas com frequência acumulada

### Exemplo de uso
- Sorted Sum (HackerRank)

---

## Kadane's Algorithm

###  Para que serve
Algoritmo para encontrar o subarray com maior soma.

### Complexidade
- Tempo: O(n)
- Espaço: O(1)

###  Quando usar
- Quando o problema pede:
  - maior subarray
  - soma máxima contínua

### Insight importante
Pode ser adaptado para:
- menor subarray
- máximo valor absoluto

### Exemplo de uso
- Max Subarray Value (HackerRank)

---

## Transformação de Sinal

### Ideia
Transformar o array alternando sinais para simplificar o problema.

### Quando usar
- Quando há padrões de par/ímpar
- Quando o problema envolve diferenças entre grupos

### Exemplo
```js
b[i] = (i % 2 === 0) ? arr[i] : -arr[i];