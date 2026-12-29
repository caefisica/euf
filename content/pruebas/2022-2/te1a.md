---
title: Presiones parciales de argón y neón
topics: [procesos]
paper: false
---
# pt
Uma mistura de gases contém iguais massas totais de argônio (massa molar $40\un{g/mol}$) e de neônio (massa molar $20\un{g/mol}$). Tratando os gases como ideais, qual é a razão entre as pressões parciais do neônio $(P_{\text{Ne}})$ e do argônio $(P_{\text{Ar}})$ na mistura?

- [x] $P_{\text{Ne}}/P_{\text{Ar}}=2{,}0$.
- [ ] $P_{\text{Ne}}/P_{\text{Ar}}=1{,}5$.
- [ ] $P_{\text{Ne}}/P_{\text{Ar}}=1{,}0$.
- [ ] $P_{\text{Ne}}/P_{\text{Ar}}=0{,}50$.
- [ ] $P_{\text{Ne}}/P_{\text{Ar}}=0{,}67$.

# es
Una mezcla de gases contiene masas totales iguales de argón (masa molar $40\un{g/mol}$) y de neón (masa molar $20\un{g/mol}$). Si se tratan los gases como ideales, ¿cuál es la razón entre las presiones parciales del neón $(P_{\text{Ne}})$ y del argón $(P_{\text{Ar}})$ en la mezcla?

# pistas
1. Cada gas se comporta como si ocupara solo el recipiente: $P_iV=n_iRT$.
2. $V$ y $T$ son los mismos para los dos. Lo que se compara es el número de moles, no la masa.
3. Si las masas son iguales, ¿qué gas tiene más moles: el de masa molar grande o el de masa molar chica?

# errores

1. Es la presión total dividida entre la del neón: $\frac{2+1}{2}=1{,}5$. La pregunta compara el neón con el argón.
2. Supone que masas iguales tienen el mismo número de moles. El neón es la mitad de pesado, así que hay el doble de moles.
3. Es la razón invertida, $P_{\text{Ar}}/P_{\text{Ne}}$. A igual masa, el gas más liviano tiene más moles y ejerce más presión.
4. Es la fracción de la presión total que ejerce el neón, $\frac{2}{2+1}=0{,}67$, no su razón con el argón.

# solución
**Ley de Dalton.** En una mezcla de gases ideales, las moléculas de un gas no afectan a las del otro. Cada gas ejerce la presión que tendría si ocupara solo el recipiente. Esa es su presión parcial, y cumple la ecuación de estado con su propio número de moles $n_i$:

$$P_iV=n_iRT\quad\Rightarrow\quad P_i=n_i\,\frac{RT}{V}$$

**Razón de presiones.** Los dos gases comparten el recipiente y están en equilibrio, así que tienen el mismo $V$ y la misma $T$. El factor $RT/V$ se cancela:

$$\frac{P_{\text{Ne}}}{P_{\text{Ar}}}=\frac{n_{\text{Ne}}}{n_{\text{Ar}}}$$

**Número de moles.** Es la masa del gas entre su masa molar. La masa $m$ es la misma para los dos:

$$n_{\text{Ne}}=\frac{m}{M_{\text{Ne}}},\qquad n_{\text{Ar}}=\frac{m}{M_{\text{Ar}}}$$

Al dividir, $m$ se cancela y las masas molares quedan invertidas:

$$\frac{P_{\text{Ne}}}{P_{\text{Ar}}}=\frac{m/M_{\text{Ne}}}{m/M_{\text{Ar}}}=\frac{M_{\text{Ar}}}{M_{\text{Ne}}}$$

$$\frac{P_{\text{Ne}}}{P_{\text{Ar}}}=\frac{40\un{g/mol}}{20\un{g/mol}}=2{,}0$$

**Comprobación.** En $40\un{g}$ de cada gas hay $1\un{mol}$ de argón y $2\un{mol}$ de neón.

**Error común.** Dividir las masas molares al revés, $M_{\text{Ne}}/M_{\text{Ar}}$, da $0{,}50$. El gas de átomos más livianos tiene más átomos en la misma masa, y por eso ejerce más presión.
