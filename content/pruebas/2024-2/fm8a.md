---
title: Fotón de 121,6 nm emitido por hidrógeno
topics: [atomos]
paper: true
---
# pt
Um fóton de comprimento de onda de $121{,}6\ \mathrm{nm}$ é emitido por um átomo de hidrogênio. As energias do átomo de hidrogênio são dadas por $E_n=-13{,}6\ \mathrm{eV}/n^2$, onde $n$ é o número quântico principal do estado em que o elétron se encontra. Qual é o valor de $n$ do estado em que o elétron se encontrava antes da emissão do fóton?

- [x] 2
- [ ] 3
- [ ] 4
- [ ] 1
- [ ] 5

# es
Un átomo de hidrógeno emite un fotón de longitud de onda $121{,}6\ \mathrm{nm}$. Las energías del átomo de hidrógeno son $E_n=-13{,}6\ \mathrm{eV}/n^2$, donde $n$ es el número cuántico principal del estado en que se encuentra el electrón. ¿Cuál es el valor de $n$ del estado en que estaba el electrón antes de emitir el fotón?

# pistas
1. Convierte la longitud de onda en energía con $E=hc/\lambda$ y $hc\approx1240\ \mathrm{eV\cdot nm}$.
2. Compara esa energía con $3{,}4\ \mathrm{eV}$, la máxima que puede liberar una transición que termina en $n=2$. ¿En qué nivel terminó el electrón?
3. Escribe la energía del fotón como $E_n-E_1$ y despeja $n$.

# errores

1. Desde $n=3$ hasta el estado fundamental, el fotón tendría $102{,}6\ \mathrm{nm}$.
2. Desde $n=4$ hasta el estado fundamental, el fotón tendría $97{,}2\ \mathrm{nm}$.
3. Es el estado final. Desde $n=1$ el átomo no puede emitir, porque no hay un nivel más bajo.
4. Desde $n=5$ hasta el estado fundamental, el fotón tendría $95{,}0\ \mathrm{nm}$.

# solución
La energía del fotón es

$$E=\frac{hc}{\lambda}\approx\frac{1240}{121{,}6}\ \mathrm{eV}\approx10{,}2\ \mathrm{eV}$$

**Nivel final.** Una transición que termina en $n=2$ o más arriba libera como máximo $13{,}6/4=3{,}4\ \mathrm{eV}$. Este fotón tiene más, así que el electrón terminó en $n=1$.

**Nivel inicial.** La energía del fotón es la diferencia $E_n-E_1$ entre los niveles:

$$-\frac{13{,}6}{n^2}+13{,}6=13{,}6\left(1-\frac1{n^2}\right)=10{,}2$$

Dividimos entre 13,6 y despejamos:

$$1-\frac1{n^2}\approx0{,}75\quad\Rightarrow\quad\frac1{n^2}\approx0{,}25$$

Entonces $n^2\approx4$ y $n=2$.

**Comprobación.** $E_2=-13{,}6/4\approx-3{,}4\ \mathrm{eV}$, y $-3{,}4-(-13{,}6)=10{,}2\ \mathrm{eV}$. Es la primera línea de la serie de Lyman, en el ultravioleta.

**Error común.** Contestar 1, que es el estado final. La pregunta pide el estado antes de la emisión.
