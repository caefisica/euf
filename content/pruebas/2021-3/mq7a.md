---
title: De qué estado pudo venir un fotón del hidrógeno
topics: [hidrogeno, momento-angular]
paper: false
---
# pt
Seja um átomo de hidrogênio inicialmente em um dado autoestado de energia. As autofunções de energia são representadas por $\phi_{nlm}$, sendo $n$ o número quântico principal e $l$ e $m$ os números quânticos de momentum angular. Na hipótese de que ocorra uma transição para o estado fundamental com a emissão de um único fóton, cujo valor do quadrado do momentum angular é $2\hbar^2$, analise as seguintes afirmações e assinale abaixo a alternativa correta.

I. O estado do átomo antes da transição poderia ser o autoestado $\phi_{21{-}1}$.
II. O estado do átomo antes da transição poderia ser o autoestado $\phi_{322}$.
III. O estado do átomo antes da transição poderia ser o autoestado $\phi_{321}$.

- [x] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Nenhuma das afirmações está correta.
- [ ] Apenas as afirmações II e III estão corretas.

# es
Considera un átomo de hidrógeno que al inicio está en cierto autoestado de energía. Las autofunciones de energía se representan con $\phi_{nlm}$, donde $n$ es el número cuántico principal y $l$ y $m$ son los números cuánticos de momento angular. Si ocurre una transición al estado fundamental con la emisión de un solo fotón, cuyo cuadrado del momento angular vale $2\hbar^2$, analiza las siguientes afirmaciones y marca la alternativa correcta.

I. El estado del átomo antes de la transición podría ser el autoestado $\phi_{21{-}1}$.
II. El estado del átomo antes de la transición podría ser el autoestado $\phi_{322}$.
III. El estado del átomo antes de la transición podría ser el autoestado $\phi_{321}$.

- [x] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Ninguna de las afirmaciones es correcta.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. El momento angular total se conserva: el del átomo al inicio es el del átomo al final más el del fotón.
2. Halla el número cuántico $j$ del fotón con $j(j+1)\hbar^2=2\hbar^2$.
3. En el estado fundamental $l=0$. ¿Qué $l$ tenía entonces el átomo antes?

# errores

1. La II es falsa. $\phi_{322}$ tiene $l=2$, y el fotón solo se lleva momento angular $1$. El átomo no podría quedar con $l=0$.
2. La III es falsa. Con $m=1$ la componente $z$ cuadra, pero $\phi_{321}$ tiene $l=2$ y el fotón solo se lleva momento angular $1$.
3. La I es correcta. $\phi_{21{-}1}$ tiene $l=1$, justo el momento angular que se lleva el fotón.
4. Las dos son falsas: $\phi_{322}$ y $\phi_{321}$ tienen $l=2$. Y falta la I, el único caso con $l=1$.

# solución
En la emisión se conserva el momento angular total. El que tenía el átomo antes se reparte entre el átomo después y el fotón.

**El fotón.** El cuadrado de un momento angular es $j(j+1)\hbar^2$. Con el valor dado,

$$j(j+1)=2\quad\Rightarrow\quad j=1$$

**El átomo al final.** El estado fundamental es $\phi_{100}$, con $l=0$. No tiene momento angular orbital.

**El átomo al inicio.** Al sumar dos momentos angulares $l_f$ y $j$, el total puede ir de $|l_f-j|$ a $l_f+j$. Con $l_f=0$ y $j=1$ solo hay una posibilidad:

$$l=1$$

El fotón se lleva todo el momento angular del átomo. El número $m$ puede ser $-1$, $0$ o $1$.

**Las afirmaciones.** En $\phi_{nlm}$, el segundo índice es $l$:

- **I es verdadera.** $\phi_{21{-}1}$ tiene $l=1$ y $m=-1$.
- **II es falsa.** $\phi_{322}$ tiene $l=2$.
- **III es falsa.** $\phi_{321}$ también tiene $l=2$. Que $m$ valga $1$ no basta.

Solo la I es correcta.

**Comprobación.** Es la regla de selección de la transición dipolar, $\Delta l=\pm1$ y $\Delta m=0,\pm1$. La transición $2p\to1s$ es la línea más intensa del hidrógeno, la Lyman alfa. Desde $3d$, el átomo baja primero a $2p$ y emite dos fotones.

**Error común.** Mirar solo $m$ y aceptar $\phi_{321}$. También debe conservarse el módulo del momento angular, no solo su componente $z$.

**Un detalle del enunciado.** No se toma en cuenta el espín del electrón. En la transición dipolar el espín no cambia, y la conclusión es la misma.
