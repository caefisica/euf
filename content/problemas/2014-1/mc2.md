---
title: Decaimiento beta del tritio, visto con mecánica clásica
topics: [gravitacion]
---

# pt

Um átomo de trítio pode ser descrito *classicamente* como um núcleo com carga elétrica $+e$, composto por um próton e dois nêutrons, circundado por um elétron orbital de carga $-e$, o qual percorre uma órbita circular de raio $r_0$. Em um processo conhecido como decaimento beta, o núcleo de trítio se transforma em um núcleo de hélio, composto por dois prótons e um nêutron, emitindo um par de partículas que rapidamente escapa do sistema atômico. Como consequência desse processo, o átomo de hélio fica ionizado uma vez, e o elétron orbital passa subitamente para uma nova situação, orbitando agora em torno de um núcleo de carga $+2e$.

(a) Supondo que o par de partículas que escapa do átomo tenha momento linear total de módulo $p$, obtenha a velocidade de recuo do átomo de hélio de massa $M$.

(b) Obtenha a energia $E_a$ do elétron orbital antes do decaimento beta.

(c) Calcule a energia $E_d$ do elétron orbital depois do decaimento beta e obtenha a razão $\rho=E_a/E_d$.

(d) Determine o momento angular total do elétron em função de $r_0$ e da massa $m$ do elétron. Calcule a maior e a menor distância entre o elétron e o núcleo na nova órbita em termos de $r_0$.

# es

Un átomo de tritio se puede describir *clásicamente* como un núcleo con carga eléctrica $+e$, formado por un protón y dos neutrones, rodeado por un electrón orbital de carga $-e$, que recorre una órbita circular de radio $r_0$. En un proceso conocido como decaimiento beta, el núcleo de tritio se transforma en un núcleo de helio, formado por dos protones y un neutrón, y emite un par de partículas que escapa rápidamente del sistema atómico. Como consecuencia de este proceso, el átomo de helio queda ionizado una vez, y el electrón orbital pasa de repente a una nueva situación, en órbita alrededor de un núcleo de carga $+2e$.

(a) Si el par de partículas que escapa del átomo tiene un momento lineal total de módulo $p$, obtén la velocidad de retroceso del átomo de helio de masa $M$.

(b) Obtén la energía $E_a$ del electrón orbital antes del decaimiento beta.

(c) Calcula la energía $E_d$ del electrón orbital después del decaimiento beta y obtén la razón $\rho=E_a/E_d$.

(d) Determina el momento angular total del electrón en función de $r_0$ y de la masa $m$ del electrón. Calcula la mayor y la menor distancia entre el electrón y el núcleo en la nueva órbita en términos de $r_0$.

# pistas

(a) El átomo estaba en reposo: el momento total sigue siendo cero.

(b) En la órbita circular, la fuerza de Coulomb es la fuerza centrípeta.

(c) El cambio es súbito: la posición y la velocidad del electrón no cambian en ese instante, solo la carga del núcleo.

(d) En las distancias extremas la velocidad radial es cero. Escribe la energía en función de $r$ y del momento angular.

# resultados

(a) $V=\dfrac pM$, en sentido opuesto al momento del par

(b) $E_a=-\dfrac{e^2}{8\pi\epsilon_0r_0}$

(c) $E_d=-\dfrac{3e^2}{8\pi\epsilon_0r_0}$ y $\rho=\dfrac13$

(d) $L=\sqrt{\dfrac{me^2r_0}{4\pi\epsilon_0}}$, $r_{\max}=r_0$ y $r_{\min}=\dfrac{r_0}3$

# solución

(a) El átomo estaba en reposo y no actúan fuerzas externas. El momento del átomo de helio es opuesto al del par:

$$MV=p\;\Rightarrow\;V=\frac pM$$

(b) **Velocidad.** La fuerza de Coulomb mantiene la órbita circular:

$$\frac{e^2}{4\pi\epsilon_0r_0^2}=\frac{mv^2}{r_0}\;\Rightarrow\;mv^2=\frac{e^2}{4\pi\epsilon_0r_0}$$

**Energía.**

$$E_a=\frac12mv^2-\frac{e^2}{4\pi\epsilon_0r_0}=-\frac{e^2}{8\pi\epsilon_0r_0}$$

(c) El par escapa tan rápido que el electrón conserva su posición y su velocidad. También se desprecia el retroceso del núcleo, mucho más pesado. La energía cinética es la misma y la potencial se duplica:

$$E_d=\frac{e^2}{8\pi\epsilon_0r_0}-\frac{2e^2}{4\pi\epsilon_0r_0}=-\frac{3e^2}{8\pi\epsilon_0r_0}$$

$$\rho=\frac{E_a}{E_d}=\frac13$$

(d) **Momento angular.** La velocidad es perpendicular al radio. Con $v$ de (b):

$$L=mvr_0=\sqrt{\frac{me^2r_0}{4\pi\epsilon_0}}$$

La fuerza es central antes y después del decaimiento, así que $L$ no cambia.

**Distancias extremas.** En ellas la velocidad radial es cero. Se define $K=e^2/4\pi\epsilon_0$, con lo que $L^2=mKr_0$ y $E_d=-3K/2r_0$:

$$E_d=\frac{L^2}{2mr^2}-\frac{2K}r$$

$$-\frac{3K}{2r_0}=\frac{Kr_0}{2r^2}-\frac{2K}r$$

Se multiplica por $2r_0r^2/K$:

$$3r^2-4r_0r+r_0^2=0$$

$$(3r-r_0)(r-r_0)=0$$

$$r_{\max}=r_0,\qquad r_{\min}=\frac{r_0}3$$

El electrón empieza la nueva órbita en su punto más lejano: el núcleo lo atrae ahora con el doble de fuerza y lo acerca.
