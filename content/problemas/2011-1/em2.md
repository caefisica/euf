---
title: Onda electromagnética en un plasma
topics: [ondas, maxwell]
---

# pt

Um plasma pode ser pensado como um gás clássico (não relativístico) de íons positivos e elétrons. Estamos interessados inicialmente na interação de uma onda eletromagnética com os elétrons livres deste plasma, já que estes têm massa muito menor do que os íons positivos.

(a) Para uma onda eletromagnética harmônica transversal, seu campo elétrico $\vec E$ pode ser expresso na forma:

$$\vec E=\vec E_0\,e^{i(\vec k\cdot\vec r-\omega t)}.$$

Mostre que nas operações envolvendo $\vec\nabla$ este operador pode ser substituído por $i\vec k$, e as derivadas temporais $\dfrac\partial{\partial t}$ por $-i\omega$. Reescreva as equações de Maxwell usando estes fatos.

(b) Considere que a onda harmônica se propaga na direção $z$ e suponha que o número médio de elétrons por unidade de volume do plasma é $n$.

Mostre que a densidade de corrente induzida pelo campo elétrico da onda é

$$\vec J=i\,\frac{ne^2}{m\omega}\,\vec E,$$

onde $e$ e $m$ são, respectivamente, a carga e a massa do elétron, e $\omega$ é a frequência da onda. Justifique cuidadosamente suas hipóteses.

(c) Partindo das equações de Maxwell, obtenha a relação de dispersão $\omega(k)$ para a propagação da onda.

(d) O plasma admite a propagação de ondas com quaisquer frequências? Justifique sua resposta.

# es

Un plasma se puede pensar como un gas clásico (no relativista) de iones positivos y electrones. Nos interesa inicialmente la interacción de una onda electromagnética con los electrones libres de este plasma, ya que tienen una masa mucho menor que la de los iones positivos.

(a) Para una onda electromagnética armónica transversal, el campo eléctrico $\vec E$ se puede expresar en la forma:

$$\vec E=\vec E_0\,e^{i(\vec k\cdot\vec r-\omega t)}.$$

Muestra que en las operaciones con $\vec\nabla$ este operador se puede sustituir por $i\vec k$, y las derivadas temporales $\dfrac\partial{\partial t}$ por $-i\omega$. Reescribe las ecuaciones de Maxwell con estos hechos.

(b) Considera que la onda armónica se propaga en la dirección $z$ y supón que el número medio de electrones por unidad de volumen del plasma es $n$.

Muestra que la densidad de corriente inducida por el campo eléctrico de la onda es

$$\vec J=i\,\frac{ne^2}{m\omega}\,\vec E,$$

donde $e$ y $m$ son, respectivamente, la carga y la masa del electrón, y $\omega$ es la frecuencia de la onda. Justifica con cuidado tus hipótesis.

(c) A partir de las ecuaciones de Maxwell, obtén la relación de dispersión $\omega(k)$ para la propagación de la onda.

(d) ¿El plasma admite la propagación de ondas con cualquier frecuencia? Justifica tu respuesta.

# pistas

(a) Deriva la exponencial respecto a $x$. ¿Qué factor sale?

(b) Escribe la segunda ley para un electrón en el campo de la onda. ¿Por qué se puede despreciar la fuerza magnética?

(c) Multiplica la ley de Faraday por $\vec k\times$ y reemplaza $\vec k\times\vec B$ con la ley de Ampère-Maxwell.

(d) ¿Qué pasa con $k$ si $\omega$ es muy pequeña?

# resultados

(a) Tu respuesta debe mostrar que cada derivada de la exponencial da un factor, $ik_x$ o $-i\omega$. Las ecuaciones quedan:

- $i\vec k\cdot\vec E=\rho/\epsilon_0$
- $\vec k\cdot\vec B=0$
- $\vec k\times\vec E=\omega\vec B$
- $i\vec k\times\vec B=\mu_0\vec J-i\mu_0\epsilon_0\omega\vec E$

(b) Tu respuesta debe partir de $m\,d\vec v/dt=e\vec E$ y $\vec J=ne\vec v$, y justificar que se desprecian:

- la fuerza magnética, porque $v\ll c$
- el movimiento de los iones, por su gran masa
- los choques entre partículas

(c) $\omega^2=\omega_p^2+c^2k^2$, con $\omega_p^2=\dfrac{ne^2}{m\epsilon_0}$

(d) No, solo $\omega>\omega_p$. Tu respuesta debe decir que si $\omega<\omega_p$, $k$ es imaginario y la onda decae.

# solución

(a) **Derivadas espaciales.** $\vec k\cdot\vec r=k_xx+k_yy+k_zz$, así que:

$$\frac{\partial\vec E}{\partial x}=ik_x\,\vec E$$

Lo mismo vale para $y$ y $z$. En el gradiente, la divergencia y el rotacional, $\vec\nabla\to i\vec k$.

**Derivada temporal.**

$$\frac{\partial\vec E}{\partial t}=-i\omega\,\vec E$$

**Ecuaciones de Maxwell.** $\vec B$, $\rho$ y $\vec J$ oscilan con la misma exponencial:

$$\vec\nabla\cdot\vec E=\frac\rho{\epsilon_0}\;\to\;i\vec k\cdot\vec E=\frac\rho{\epsilon_0}$$

$$\vec\nabla\cdot\vec B=0\;\to\;\vec k\cdot\vec B=0$$

$$\vec\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}\;\to\;\vec k\times\vec E=\omega\vec B$$

La de Ampère-Maxwell, $\vec\nabla\times\vec B=\mu_0\vec J+\mu_0\epsilon_0\,\partial\vec E/\partial t$, queda:

$$i\vec k\times\vec B=\mu_0\vec J-i\mu_0\epsilon_0\omega\vec E$$

(b) **Hipótesis.**

- **Fuerza magnética.** En la onda $B\sim E/c$, así que $evB\sim(v/c)\,eE$. Es despreciable si $v\ll c$.
- **Iones.** Son mucho más pesados y casi no se mueven. Solo los electrones llevan corriente.
- **Choques.** El plasma es poco denso y no hay fuerza de roce.
- **Campo uniforme.** El electrón se desplaza mucho menos que una longitud de onda y ve un campo que solo depende del tiempo.

**Segunda ley.** La velocidad oscila con la frecuencia de la onda, $d\vec v/dt=-i\omega\vec v$:

$$-i\omega m\vec v=e\vec E\;\Rightarrow\;\vec v=\frac{ie}{m\omega}\,\vec E$$

**Corriente.** Hay $n$ electrones por unidad de volumen:

$$\vec J=ne\vec v=i\,\frac{ne^2}{m\omega}\,\vec E$$

(c) **Onda transversal.** $\vec k\cdot\vec E=0$, así que:

$$\vec k\times(\vec k\times\vec E)=\vec k(\vec k\cdot\vec E)-k^2\vec E=-k^2\vec E$$

**Ley de Faraday.** Se multiplica por $\vec k\times$:

$$-k^2\vec E=\omega\,\vec k\times\vec B$$

**Ley de Ampère-Maxwell.** Se divide por $i$ y se usa $\vec J$ de (b):

$$\vec k\times\vec B=\bigg(\frac{\mu_0ne^2}{m\omega}-\mu_0\epsilon_0\omega\bigg)\vec E$$

**Juntas.**

$$-k^2=\frac{\mu_0ne^2}m-\mu_0\epsilon_0\omega^2$$

Con $\mu_0\epsilon_0=1/c^2$ se despeja $\omega^2$:

$$\omega^2=\omega_p^2+c^2k^2,\qquad\omega_p^2=\frac{ne^2}{m\epsilon_0}$$

$\omega_p$ es la frecuencia de plasma.

(d) **Número de onda.**

$$k=\frac1c\sqrt{\omega^2-\omega_p^2}$$

- Si $\omega>\omega_p$, $k$ es real y la onda se propaga.
- Si $\omega<\omega_p$, $k=i\kappa$ y el campo decae como $e^{-\kappa z}$. La onda no se propaga: el plasma la refleja.

Por eso la ionosfera refleja las ondas de radio de baja frecuencia y deja pasar las de alta.
