---
title: Presiones parciales de helio y neón
topics: [procesos]
paper: false
---
# pt
Uma mistura de gases contém iguais massas totais de hélio (massa molar $4{,}0\un{g/mol}$) e de neônio (massa molar $20\un{g/mol}$). Tratando os gases como ideais, qual é a razão entre as pressões parciais do hélio $(P_{\text{He}})$ e do neônio $(P_{\text{Ne}})$ na mistura?

- [x] $P_{\text{He}}/P_{\text{Ne}}=5{,}0$.
- [ ] $P_{\text{He}}/P_{\text{Ne}}=2{,}0$.
- [ ] $P_{\text{He}}/P_{\text{Ne}}=1{,}0$.
- [ ] $P_{\text{He}}/P_{\text{Ne}}=0{,}50$.
- [ ] $P_{\text{He}}/P_{\text{Ne}}=0{,}20$.

# es
Una mezcla de gases contiene masas totales iguales de helio (masa molar $4{,}0\un{g/mol}$) y de neón (masa molar $20\un{g/mol}$). Si se tratan los gases como ideales, ¿cuál es la razón entre las presiones parciales del helio $(P_{\text{He}})$ y del neón $(P_{\text{Ne}})$ en la mezcla?

# pistas
1. Cada gas se comporta como si ocupara solo el recipiente: $P_iV=n_iRT$.
2. $V$ y $T$ son los mismos para los dos. Lo que se compara es el número de moles, no la masa.
3. Si las masas son iguales, ¿qué gas tiene más moles: el de masa molar grande o el de masa molar chica?

# errores

1. Haría falta que el neón fuera solo el doble de pesado que el helio. Las masas molares son $20$ y $4{,}0\un{g/mol}$, y su razón es 5.
2. Supone que masas iguales tienen el mismo número de moles. El helio es cinco veces más liviano, así que hay cinco veces más moles.
3. Una razón menor que 1 significaría que hay menos moles de helio que de neón. A igual masa ocurre lo contrario.
4. Es la razón invertida, $P_{\text{Ne}}/P_{\text{He}}$. A igual masa, el gas más liviano tiene más moles y ejerce más presión.

# solución
**Ley de Dalton.** En una mezcla de gases ideales, las moléculas de un gas no afectan a las del otro. Cada gas ejerce la presión que tendría si ocupara solo el recipiente. Esa es su presión parcial, y cumple la ecuación de estado con su propio número de moles $n_i$:

$$P_iV=n_iRT\quad\Rightarrow\quad P_i=n_i\,\frac{RT}{V}$$

**Razón de presiones.** Los dos gases comparten el recipiente y están en equilibrio, así que tienen el mismo $V$ y la misma $T$. El factor $RT/V$ se cancela:

$$\frac{P_{\text{He}}}{P_{\text{Ne}}}=\frac{n_{\text{He}}}{n_{\text{Ne}}}$$

**Número de moles.** Es la masa del gas entre su masa molar. La masa $m$ es la misma para los dos:

$$n_{\text{He}}=\frac{m}{M_{\text{He}}},\qquad n_{\text{Ne}}=\frac{m}{M_{\text{Ne}}}$$

Al dividir, $m$ se cancela y las masas molares quedan invertidas:

$$\frac{P_{\text{He}}}{P_{\text{Ne}}}=\frac{m/M_{\text{He}}}{m/M_{\text{Ne}}}=\frac{M_{\text{Ne}}}{M_{\text{He}}}$$

$$\frac{P_{\text{He}}}{P_{\text{Ne}}}=\frac{20\un{g/mol}}{4{,}0\un{g/mol}}=5{,}0$$

**Comprobación.** En $20\un{g}$ de cada gas hay $1\un{mol}$ de neón y $5\un{mol}$ de helio.

**Error común.** Dividir las masas molares al revés, $M_{\text{He}}/M_{\text{Ne}}$, da $0{,}20$. El gas de átomos más livianos tiene más átomos en la misma masa, y por eso ejerce más presión.
