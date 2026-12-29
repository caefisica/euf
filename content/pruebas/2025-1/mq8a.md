---
title: Lo que siempre cumplen las autofunciones de H
topics: [formalismo]
paper: false
---
# pt
Seja $\{\ket{n}\}$ um conjunto de autofunções reais e ortonormais de um hamiltoniano $\hat H$ em uma dimensão, correspondentes aos autovalores de energia $E_n$. Seja $\hat p$ o operador momento linear. Qual (ou quais) das seguintes afirmações deve ser sempre verdadeira?

I. $\langle m|n\rangle\ne0$.
II. $\ket{n}$ é uma autofunção de $\hat p^2$.
III. $\langle m|\hat H|n\rangle=\delta_{mn}E_n$.

- [x] Apenas III.
- [ ] Apenas I.
- [ ] Apenas II.
- [ ] Apenas I e III.
- [ ] Apenas II e III.

# es
Sea $\{\ket{n}\}$ un conjunto de autofunciones reales y ortonormales de un hamiltoniano $\hat H$ en una dimensión, correspondientes a los autovalores de energía $E_n$. Sea $\hat p$ el operador momento lineal. ¿Cuál (o cuáles) de las siguientes afirmaciones debe ser siempre verdadera?

I. $\langle m|n\rangle\ne0$.
II. $\ket{n}$ es una autofunción de $\hat p^2$.
III. $\langle m|\hat H|n\rangle=\delta_{mn}E_n$.

- [x] Solo III.
- [ ] Solo I.
- [ ] Solo II.
- [ ] Solo I y III.
- [ ] Solo II y III.

# pistas
1. ¿Qué quiere decir que el conjunto sea ortonormal?
2. Para la afirmación sobre $\hat p^2$, busca un contraejemplo: el oscilador armónico.

# errores

1. La I es falsa: las funciones son ortonormales, y $\langle m|n\rangle=0$ si $m\ne n$.
2. La II solo vale si el potencial es constante. Con $V(x)$ cualquiera, $\hat p^2$ no conmuta con $\hat H$.
3. La III es cierta, pero la I no: las funciones son ortonormales, y $\langle m|n\rangle=0$ si $m\ne n$.
4. La III es cierta, pero la II no: con $V(x)$ cualquiera, $\hat p^2$ no conmuta con $\hat H$. En el oscilador armónico, por ejemplo, no se cumple.

# solución
- **I es falsa.** Ortonormal quiere decir $\langle m|n\rangle=\delta_{mn}$, que es cero si $m\ne n$.
- **III es verdadera.** Como $\hat H\ket{n}=E_n\ket{n}$, resulta $\langle m|\hat H|n\rangle=E_n\langle m|n\rangle=\delta_{mn}E_n$.
- **II no se cumple siempre.** De $\hat H=\hat p^2/2m+V(\hat x)$ sale $\hat p^2=2m\,(\hat H-V(\hat x))$. Al aplicarlo queda $\hat p^2\ket{n}=2m\,(E_n-V(x))\ket{n}$. El factor $E_n-V(x)$ cambia de un punto a otro si el potencial no es constante, así que no es un autovalor. Es lo que pasa en el oscilador armónico.

**Error común.** La II parece cierta porque sí lo es para la partícula en una caja, donde $V=0$. El enunciado pide lo que vale **siempre**.
