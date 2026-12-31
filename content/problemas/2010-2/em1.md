---
title: Esfera metálica en un campo eléctrico uniforme
topics: [electrostatica, materiales]
---

# pt

Coloca-se uma esfera metálica descarregada, de raio $R$, numa região do espaço inicialmente preenchida por um campo elétrico dado por $\vec E_i=E_0\,\hat k$. Escolha a origem do sistema de coordenadas no centro da esfera.

(a) Esboce as linhas do campo elétrico em toda a região do espaço. Justifique o esboço utilizando argumentos físicos.

(b) Determine o campo elétrico $\vec E_f(\vec r)$ em toda a região do espaço. Em particular, encontre os campos para os pontos em que $|\vec r|\gg R$ e $|\vec r|\approx R$ e verifique se eles são consistentes com o esboço no item (a).

(c) Ache a densidade de carga na esfera. Se a esfera possuir raio igual a 10 cm e $E_0=100$ N/C, calcule as cargas acumuladas nos hemisférios norte e sul da esfera.

(d) Suponha que a esfera metálica seja substituída por uma esfera dielétrica. Discuta **qualitativamente** o que ocorre neste caso e esboce as linhas do campo elétrico em toda a região do espaço.

# es

Se coloca una esfera metálica descargada, de radio $R$, en una región del espacio inicialmente ocupada por un campo eléctrico dado por $\vec E_i=E_0\,\hat k$. Elige el origen del sistema de coordenadas en el centro de la esfera.

(a) Esboza las líneas del campo eléctrico en todo el espacio. Justifica el esquema con argumentos físicos.

(b) Determina el campo eléctrico $\vec E_f(\vec r)$ en todo el espacio. En particular, halla los campos en los puntos en que $|\vec r|\gg R$ y $|\vec r|\approx R$ y verifica si son consistentes con el esquema de (a).

(c) Halla la densidad de carga en la esfera. Si la esfera tiene un radio de 10 cm y $E_0=100$ N/C, calcula las cargas acumuladas en los hemisferios norte y sur de la esfera.

(d) Supón que la esfera metálica se sustituye por una esfera dieléctrica. Discute **cualitativamente** qué ocurre en este caso y esboza las líneas del campo eléctrico en todo el espacio.

# pistas

(a) ¿Cuánto vale el campo dentro de un conductor? ¿Con qué ángulo llegan las líneas a su superficie?

(b) Fuera, prueba con el potencial del campo uniforme más el de un dipolo en el centro. Elige el dipolo para que $V=0$ en $r=R$.

(c) $\sigma=\epsilon_0E_r$ en $r=R$. Integra en medio casquete.

(d) El dieléctrico se polariza. ¿El campo de esa polarización anula el campo interior o solo lo reduce?

# resultados

(a) Tu esquema debe mostrar:

- ninguna línea dentro de la esfera
- líneas perpendiculares a la superficie: llegan por el sur y salen por el norte
- líneas rectas y paralelas a $\hat k$ lejos de la esfera

(b) Dentro, $\vec E_f=0$. Fuera:

- $E_r=E_0\bigg(1+\dfrac{2R^3}{r^3}\bigg)\cos\theta$
- $E_\theta=-E_0\bigg(1-\dfrac{R^3}{r^3}\bigg)\sin\theta$

Si $r\gg R$, $\vec E_f\approx E_0\hat k$. Si $r\approx R$, $\vec E_f\approx3E_0\cos\theta\,\hat r$.

(c) $\sigma=3\epsilon_0E_0\cos\theta$. Las cargas son $\pm3\pi\epsilon_0E_0R^2\approx\pm8{,}3\times10^{-11}$ C, positiva en el norte y negativa en el sur.

(d) Tu respuesta debe decir que la esfera se polariza y que el campo interior se reduce, pero no se anula. Tu esquema debe mostrar:

- líneas que se acercan a la esfera y la atraviesan
- dentro, líneas rectas y paralelas a $\hat k$
- en la superficie, un quiebre, sin llegar perpendiculares

# solución

(a) **Argumentos.**

- En equilibrio el campo dentro de un conductor es cero: no hay líneas.
- La superficie es equipotencial, así que las líneas llegan perpendiculares.
- El campo empuja carga positiva al norte y deja negativa en el sur. Las líneas terminan en el sur y salen del norte.
- Lejos, la esfera casi no influye y el campo es $E_0\hat k$.

![Las líneas suben, terminan perpendiculares en la mitad inferior de la esfera y salen de la superior. Las más alejadas se curvan hacia ella](em1-conductor.svg)

(b) **Potencial.** Fuera se suma el campo uniforme y un dipolo $\vec p=p\,\hat k$ en el centro, creado por las cargas de la esfera:

$$V=-E_0r\cos\theta+\frac{p\cos\theta}{4\pi\epsilon_0r^2}$$

**Condición en la superficie.** $V(R)=0$ para todo $\theta$:

$$p=4\pi\epsilon_0R^3E_0$$

$$V=-E_0\bigg(r-\frac{R^3}{r^2}\bigg)\cos\theta$$

Cumple la ecuación de Laplace y las dos condiciones de borde, así que es la única solución.

**Campo.** $\vec E=-\vec\nabla V$:

$$E_r=-\frac{\partial V}{\partial r}=E_0\bigg(1+\frac{2R^3}{r^3}\bigg)\cos\theta$$

$$E_\theta=-\frac1r\frac{\partial V}{\partial\theta}=-E_0\bigg(1-\frac{R^3}{r^3}\bigg)\sin\theta$$

Dentro, $\vec E_f=0$.

**Lejos, $r\gg R$.** $\vec E_f\approx E_0(\cos\theta\,\hat r-\sin\theta\,\hat\theta)=E_0\hat k$: líneas paralelas.

**Cerca, $r\approx R$.** $\vec E_f\approx3E_0\cos\theta\,\hat r$: es radial, perpendicular a la superficie. Sale en el norte, donde $\cos\theta>0$, y entra en el sur. Coincide con el esquema.

(c) **Densidad de carga.** Junto a un conductor $E_r=\sigma/\epsilon_0$:

$$\sigma=3\epsilon_0E_0\cos\theta$$

**Hemisferio norte.** $dA=2\pi R^2\sin\theta\,d\theta$, con $\theta$ de $0$ a $\pi/2$:

$$Q=6\pi\epsilon_0E_0R^2\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta$$

La integral vale $1/2$:

$$Q=3\pi\epsilon_0E_0R^2$$

**Números.** Con $\epsilon_0=8{,}85\times10^{-12}$ C²/N·m²:

$$Q=3\pi(8{,}85\times10^{-12})(100)(0{,}1)^2$$

$$Q\approx8{,}3\times10^{-11}\text{ C}$$

En el sur hay $-8{,}3\times10^{-11}$ C: la esfera sigue descargada en total.

(d) **Polarización.** En un dieléctrico no hay cargas libres. Las moléculas se polarizan a lo largo de $\hat k$ y aparece carga ligada, positiva en el norte y negativa en el sur.

**Dentro.** Esa carga crea un campo opuesto a $E_0$, pero más débil. El campo interior es menor que $E_0$, uniforme y paralelo a $\hat k$.

**Fuera.** Es otra vez $E_0\hat k$ más un dipolo, menor que el del conductor.

![Las líneas se acercan a la esfera, la atraviesan en rectas verticales y vuelven a separarse](em1-dielectrico.svg)

Las líneas se concentran hacia la esfera y se quiebran en la superficie por la carga ligada.
