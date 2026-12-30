---
title: Tres fermiones de espín 1/2 en un pozo cuadrado
topics: [identicas, potenciales-1d]
paper: true
---
# pt
Três férmions idênticos de massa $m$ e spin $s=1/2$ são colocados em um poço de potencial quadrado infinito bidimensional de lado $2a$. Os níveis de energia de partícula única deste sistema, independentes da projeção de spin, são

$$E(n_x,n_y)=\frac{\hbar^2\pi^2}{8ma^2}\big(n_x^2+n_y^2\big),$$

onde $\hbar$ é a constante de Planck dividida por $2\pi$ e $n_x$ e $n_y$ assumem valores inteiros positivos, $n_x,n_y=1,2,3,\cdots$. Desprezando os efeitos de interação entre as partículas, determine a energia do estado fundamental $E_0$ do sistema e sua degenerescência $g_0$.

- [x] $E_0=\dfrac{9\hbar^2\pi^2}{8ma^2}$ e $g_0=4$
- [ ] $E_0=\dfrac{7\hbar^2\pi^2}{8ma^2}$ e $g_0=4$
- [ ] $E_0=\dfrac{7\hbar^2\pi^2}{8ma^2}$ e $g_0=2$
- [ ] $E_0=\dfrac{12\hbar^2\pi^2}{8ma^2}$ e $g_0=8$
- [ ] $E_0=\dfrac{6\hbar^2\pi^2}{8ma^2}$ e $g_0=1$

# es
Tres fermiones idénticos de masa $m$ y espín $s=1/2$ se colocan en un pozo de potencial cuadrado infinito bidimensional de lado $2a$. Los niveles de energía de una sola partícula, que no dependen de la proyección del espín, son

$$E(n_x,n_y)=\frac{\hbar^2\pi^2}{8ma^2}\big(n_x^2+n_y^2\big),$$

donde $\hbar$ es la constante de Planck dividida entre $2\pi$ y $n_x$ y $n_y$ toman valores enteros positivos, $n_x,n_y=1,2,3,\cdots$. Despreciando la interacción entre las partículas, determina la energía del estado fundamental $E_0$ del sistema y su degeneración $g_0$.

- [x] $E_0=\dfrac{9\hbar^2\pi^2}{8ma^2}$ y $g_0=4$
- [ ] $E_0=\dfrac{7\hbar^2\pi^2}{8ma^2}$ y $g_0=4$
- [ ] $E_0=\dfrac{7\hbar^2\pi^2}{8ma^2}$ y $g_0=2$
- [ ] $E_0=\dfrac{12\hbar^2\pi^2}{8ma^2}$ y $g_0=8$
- [ ] $E_0=\dfrac{6\hbar^2\pi^2}{8ma^2}$ y $g_0=1$

# pistas
1. Por el principio de Pauli, en cada estado espacial caben como máximo dos fermiones de espín $\frac12$.
2. Ordena los niveles $(n_x,n_y)$ por energía. ¿Cuál sigue a $(1,1)$?
3. Para la degeneración, cuenta de cuántas formas puede estar el tercer fermión: estado espacial y espín.

# errores
1. La degeneración es correcta, pero la energía cuenta un solo fermión en $(1,1)$, $2+5=7$. Son dos: $2+2+5=9$.
2. Cuenta un solo fermión en el nivel más bajo y olvida que $(1,2)$ y $(2,1)$ tienen la misma energía.
3. Pone un fermión en $(1,1)$ y dos en el segundo nivel, $2+5+5=12$. En $(1,1)$ todavía cabe otro, con espín opuesto.
4. Pone los tres fermiones en $(1,1)$. Solo hay dos estados de espín, así que el tercero no cabe.

# solución
Sin interacción, la energía total es la suma de las energías de cada partícula. El principio de Pauli decide cuántas caben en cada nivel. Medimos la energía en unidades de $\varepsilon=\hbar^2\pi^2/(8ma^2)$.

**Niveles de una partícula.**

- $(1,1)$: energía $1+1=2$.
- $(1,2)$ y $(2,1)$: energía $1+4=5$.

**Llenado.** En $(1,1)$ caben dos fermiones, con espines opuestos. El tercero va al siguiente nivel:

$$E_0=(2+2+5)\,\varepsilon=9\varepsilon=\frac{9\hbar^2\pi^2}{8ma^2}$$

**Degeneración.** Los dos fermiones de $(1,1)$ tienen una sola configuración posible. El tercero puede estar en 2 estados espaciales y con 2 proyecciones de espín:

$$g_0=2\cdot2=4$$

**Comprobación.** El siguiente estado del sistema, con un fermión en $(1,1)$ y dos en el segundo nivel, tiene energía $12\varepsilon$. Es mayor que $9\varepsilon$, así que el estado hallado es el fundamental.
