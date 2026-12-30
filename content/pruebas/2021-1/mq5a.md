---
title: "Átomo de hidrógeno en una superposición: energía media"
topics: [hidrogeno]
paper: true
---
# pt
Considere um átomo de hidrogênio, sem levar em conta o spin do elétron, em um estado descrito pela função de onda

$$\Psi(\mathbf r)=\frac{1}{\sqrt{11}}\left(\psi_{100}-3\psi_{211}+\psi_{322}\right),$$

onde as funções $\psi_{nlm}(\mathbf r)$ são autofunções normalizadas do operador Hamiltoniano. Dentre as alternativas abaixo, escolha aquela que representa o valor esperado da energia neste estado, expresso em termos da energia do estado fundamental $E_0$.

- [x] $\dfrac{11}{36}E_0$
- [ ] $0$
- [ ] $-\dfrac{7}{11}E_0$
- [ ] $E_0$
- [ ] $-\dfrac{41}{396}E_0$

# es
Considera un átomo de hidrógeno, sin tener en cuenta el espín del electrón, en un estado descrito por la función de onda

$$\Psi(\mathbf r)=\frac{1}{\sqrt{11}}\left(\psi_{100}-3\psi_{211}+\psi_{322}\right),$$

donde las funciones $\psi_{nlm}(\mathbf r)$ son autofunciones normalizadas del operador hamiltoniano. Entre las alternativas, elige la que representa el valor esperado de la energía en este estado, en función de la energía del estado fundamental $E_0$.

# pistas
1. La probabilidad de cada componente es el módulo al cuadrado de su coeficiente. ¿Qué pasa con el signo menos?
2. La energía solo depende de $n$: $E_n=E_0/n^2$.
3. El valor esperado es la suma de cada valor por su probabilidad.

# errores

1. Los tres estados tienen energía negativa, así que su promedio no puede ser cero.
2. Da a los tres estados la energía $E_0$ y a $\psi_{211}$ la probabilidad $-\frac9{11}$. La energía es $\frac{E_0}{n^2}$, y una probabilidad nunca es negativa.
3. Sería la energía si el átomo estuviera siempre en el estado fundamental. La probabilidad de encontrarlo ahí es solo $\frac1{11}$.
4. Usa el coeficiente con su signo, como si la probabilidad de $\psi_{211}$ fuera $-\frac9{11}$. Una probabilidad nunca es negativa.

# solución
**Las probabilidades.** Las autofunciones $\psi_{nlm}$ son ortonormales. La probabilidad de cada una es el módulo al cuadrado de su coeficiente:

$$P_{100}=\frac1{11},\qquad P_{211}=\frac{(-3)^2}{11}=\frac9{11},\qquad P_{322}=\frac1{11}$$

Suman 1, así que el estado está normalizado.

**Las energías.** En el hidrógeno la energía solo depende de $n$:

$$E_n=\frac{E_0}{n^2}\quad\Rightarrow\quad E_1=E_0,\qquad E_2=\frac{E_0}4,\qquad E_3=\frac{E_0}9$$

**El promedio.** Se suma cada energía por su probabilidad:

$$\langle E\rangle=\frac{E_0}{11}\left(1+\frac94+\frac19\right)$$

Con denominador común 36:

$$1+\frac94+\frac19=\frac{36+81+4}{36}=\frac{121}{36}$$

$$\langle E\rangle=\frac{121}{11\cdot36}E_0=\frac{11}{36}E_0$$

**Comprobación.** $\frac{11}{36}\approx0{,}31$ está cerca de $\frac14$, el valor del nivel $n=2$, que tiene la mayor probabilidad. Y queda entre $\frac19$ y $1$, como todo promedio de esos valores.

**Error común.** Usar el coeficiente con su signo, como si la probabilidad de $\psi_{211}$ fuera $-\frac9{11}$. Daría $-\frac{41}{396}E_0$, que está entre las opciones. Una probabilidad nunca es negativa.
