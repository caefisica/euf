---
title: Lo que siempre cumplen las autofunciones de H
topics: [formalismo]
paper: false
---
# pt
Seja $\{\ket{n}\}$ um conjunto de autofunções reais e ortonormais de um hamiltoniano $\hat H$ em uma dimensão, correspondentes aos autovalores de energia $E_n$. Seja $\hat x$ o operador posição. Qual (ou quais) das seguintes afirmações deve ser sempre verdadeira?

I. $\langle m|n\rangle\ne0$.
II. $\langle m|\hat H|n\rangle=\delta_{mn}E_n$.
III. $\ket{n}$ é uma autofunção de $\hat x^2$.

- [x] Apenas II.
- [ ] Apenas III.
- [ ] Apenas I.
- [ ] Apenas I e II.
- [ ] Apenas II e III.

# es
Sea $\{\ket{n}\}$ un conjunto de autofunciones reales y ortonormales de un hamiltoniano $\hat H$ en una dimensión, correspondientes a los autovalores de energía $E_n$. Sea $\hat x$ el operador posición. ¿Cuál (o cuáles) de las siguientes afirmaciones debe ser siempre verdadera?

I. $\langle m|n\rangle\ne0$.
II. $\langle m|\hat H|n\rangle=\delta_{mn}E_n$.
III. $\ket{n}$ es una autofunción de $\hat x^2$.

- [x] Solo II.
- [ ] Solo III.
- [ ] Solo I.
- [ ] Solo I y II.
- [ ] Solo II y III.

# pistas
1. ¿Qué quiere decir que el conjunto sea ortonormal?
2. Para la afirmación sobre $\hat x^2$, busca un contraejemplo: cualquier pozo.

# solución
- **I es falsa.** Ortonormal quiere decir $\langle m|n\rangle=\delta_{mn}$, que es cero si $m\ne n$.
- **II es verdadera.** Como $\hat H\ket{n}=E_n\ket{n}$, resulta $\langle m|\hat H|n\rangle=E_n\langle m|n\rangle=\delta_{mn}E_n$.
- **III no se cumple siempre.** Una autofunción de $\hat x^2$ solo puede ser distinta de cero en los puntos donde $x^2$ tiene un único valor. Las autofunciones de energía se extienden por toda una región, así que no lo son.

**Error común.** Las autofunciones de $\hat H$ no tienen por qué serlo de otros operadores. Solo hay autofunciones comunes si los operadores conmutan.
