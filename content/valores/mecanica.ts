import { family, num, ratio, times, twoFigures } from "../../build/values.ts";

const tex = String.raw;

export const mecanica = [
  // The gravity at the surface against the gravity further away.
  family({
    question: "2022-1/mc1a",
    printed: { n: 2 },
    others: [{ n: 3 }, { n: 4 }, { n: 5 }],
    write({ n }) {
      return {
        pt: [`r=${n}R`],
        answer: `$${n ** 2}$`,
        mistakes: [
          [`$${n}$`, "olvida que la distancia va al cuadrado."],
          [
            `$${(n - 1) ** 2}$`,
            tex`usa la altura sobre el suelo, $${times(n - 1, 1, "R")}$, en vez de la distancia al centro, $${n}R$.`,
          ],
          [`$${n ** 3}$`, "eleva la distancia al cubo."],
          [
            `$1/${n ** 2}$`,
            "es el cociente al revés. La fuerza en la superficie es la mayor de las dos.",
          ],
        ],
        solution: tex`
Llamamos $M$ a la masa de la Tierra, $m$ a la de la partícula y $G$ a la constante de gravitación. Una esfera uniforme atrae a una partícula que está fuera de ella, o sobre su superficie, como si toda su masa estuviera en el centro. Los dos puntos cumplen $r\ge R$, así que en ambos vale

$$F(r)=\frac{GMm}{r^2}$$

**En la superficie.** Con $r=R$,

$$F(R)=\frac{GMm}{R^2}$$

**En el punto lejano.** Con $r=${n}R$ el cuadrado alcanza también al $${n}$:

$$F(${n}R)=\frac{GMm}{(${n}R)^2}=\frac{GMm}{${n ** 2}R^2}$$

**El cociente.** Dividir entre una fracción es multiplicar por su inversa, y $GMm$ y $R^2$ se cancelan:

$$\frac{F(R)}{F(${n}R)}=\frac{GMm}{R^2}\cdot\frac{${n ** 2}R^2}{GMm}=${n ** 2}$$

**Comprobación.** La fuerza es mayor en el punto más cercano, así que el cociente debe ser mayor que $1$.`,
      };
    },
  }),

  // The torque that slows a cylinder.
  family({
    question: "2022-1/mc3a",
    printed: { inertia: 4, start: 80, end: 40, time: 10 },
    others: [
      { inertia: 3, start: 90, end: 30, time: 10 },
      { inertia: 5, start: 60, end: 20, time: 10 },
      { inertia: 6, start: 50, end: 20, time: 15 },
    ],
    write({ inertia, start, end, time }) {
      const slowing = (start - end) / time;
      const torque = inertia * slowing;
      const angle = ((start + end) / 2) * time;
      const option = (value: number) => tex`$${value}\un{N\cdot m}$`;
      return {
        pt: [
          tex`$${inertia}\un{kg`,
          `$${start}$ radianos`,
          `$${time}$ segundos`,
          `$${end}$ radianos`,
        ],
        es: [
          tex`$${inertia}\un{kg`,
          `$${start}$ radianes`,
          `$${time}$ segundos`,
          `$${end}$ radianes`,
        ],
        answer: option(torque),
        mistakes: [
          [
            option((inertia * start) / time),
            "usa la velocidad inicial en vez del cambio. Es el torque que detendría el cilindro por completo en ese tiempo.",
          ],
          [
            option((inertia * end) / time),
            "usa la velocidad final en vez del cambio de velocidad.",
          ],
          [
            option((inertia * (start + end)) / time),
            "suma las dos velocidades en vez de restarlas.",
          ],
          [
            option(slowing),
            "es la aceleración angular. Falta multiplicar por el momento de inercia.",
          ],
        ],
        solution: tex`
La segunda ley de Newton para la rotación alrededor de un eje fijo dice que el torque $\tau$ es el momento de inercia $I$ por la aceleración angular $\alpha=\dd\omega/\dd t$:

$$\tau=I\alpha$$

**Aceleración angular.** El torque es constante e $I$ no cambia, así que $\alpha$ también es constante. Entonces es igual al cambio de $\omega$ dividido entre el tiempo:

$$\alpha=\frac{\omega_f-\omega_i}{\Delta t}=\frac{${end}-${start}}{${time}}\un{rad/s^2}=-${slowing}\un{rad/s^2}$$

El signo negativo indica que el cilindro frena.

**Torque.** En módulo,

$$|\tau|=I|\alpha|=(${inertia}\un{kg\cdot m^2})(${slowing}\un{rad/s^2})=${torque}\un{N\cdot m}$$

**Comprobación.** El trabajo del torque debe ser igual a la energía cinética que se pierde. Con aceleración constante, el ángulo girado es la velocidad media por el tiempo:

$$\Delta\theta=\frac{${start}+${end}}{2}\cdot${time}=${angle}\un{rad}$$

El trabajo es $${torque}\cdot${angle}=${torque * angle}\un{J}$, en módulo. La energía perdida es

$$\frac12I(\omega_i^2-\omega_f^2)=\frac12\cdot${inertia}\,(${start ** 2}-${end ** 2})=${(inertia * (start ** 2 - end ** 2)) / 2}\un{J}$$`,
      };
    },
  }),

  // The work of a spring that does not follow Hooke's law.
  family({
    question: "2022-1/mc8a",
    printed: { k: 10, beta: 100, x: 0.2 },
    others: [
      { k: 20, beta: 100, x: 0.2 },
      { k: 50, beta: 400, x: 0.1 },
      { k: 30, beta: 100, x: 0.4 },
    ],
    write({ k, beta, x }) {
      const hooke = (k * x ** 2) / 2;
      const cubic = (beta * x ** 4) / 4;
      const option = (value: number) => tex`$${num(value, 2)}\un{J}$`;
      return {
        pt: [tex`k=${k}\un{N/m}`, tex`\beta=${beta}\un`, tex`$${num(x, 1)}\un{m}$`],
        answer: option(cubic - hooke),
        mistakes: [
          [option(-hooke), tex`es solo el término de Hooke. Olvida $\beta x^3$.`],
          [
            option(-hooke - cubic),
            "le pone el mismo signo a los dos términos. El cúbico debilita la fuerza del resorte.",
          ],
          [
            option(x * (beta * x ** 3 - k * x)),
            "multiplica la fuerza final por el alargamiento. La fuerza cambia en el camino, así que hay que integrar.",
          ],
          [
            option(hooke - cubic),
            "tiene el signo contrario. La fuerza se opone al alargamiento, y su trabajo es negativo.",
          ],
        ],
        solution: tex`
La fuerza cambia con $x$, así que el trabajo no es fuerza por distancia. Hay que sumar los trabajos $F(x)\,\dd x$ de cada tramo pequeño, desde $x=0$, donde el resorte no está deformado, hasta el alargamiento $x_0$:

$$W=\int_0^{x_0}F(x)\,\dd x=\int_0^{x_0}(-kx+\beta x^3)\,\dd x$$

**La integral.** La primitiva de $x$ es $x^2/2$ y la de $x^3$ es $x^4/4$. En $x=0$ las dos son cero:

$$W=-\frac{kx_0^2}{2}+\frac{\beta x_0^4}{4}$$

**Los números.** Con $x_0=${num(x, 1)}\un m$ se tiene $x_0^2=${num(x ** 2, 2)}\un{m^2}$ y $x_0^4=(${num(x ** 2, 2)})^2=${num(x ** 4, 4)}\un{m^4}$. El término de Hooke es

$$-\frac{kx_0^2}{2}=-\frac{${k}\cdot${num(x ** 2, 2)}}{2}=-${num(hooke, 2)}\un J$$

y el término cúbico es

$$\frac{\beta x_0^4}{4}=\frac{${beta}\cdot${num(x ** 4, 4)}}{4}=${num(cubic, 2)}\un J$$

La suma da

$$W=-${num(hooke, 2)}+${num(cubic, 2)}=${num(cubic - hooke, 2)}\un J$$

**Comprobación.** El término cúbico debilita la fuerza, así que el módulo debe ser menor que el de Hooke, $${num(hooke, 2)}\un J$. El signo es negativo porque la fuerza se opone al alargamiento en todo el recorrido: solo cambiaría de sentido en $x=\sqrt{k/\beta}\approx${num(Math.sqrt(k / beta), 2)}\un m$.`,
      };
    },
  }),

  // Two masses that pull a third one over two pulleys.
  family({
    question: "2020-2/mc1a",
    printed: { side: 1, middle: 1, masses: "M_1=M_2=M_3=1{,}0$ kg" },
    others: [
      { side: 1.5, middle: 1, masses: "M_1=M_2=1{,}5$ kg, $M_3=1{,}0$ kg" },
      { side: 2, middle: 1, masses: "M_1=M_2=2{,}0$ kg, $M_3=1{,}0$ kg" },
      { side: 1, middle: 3, masses: "M_1=M_2=1{,}0$ kg, $M_3=3{,}0$ kg" },
    ],
    write({ side, middle, masses }) {
      const net = 2 * side - middle;
      const total = 2 * side + middle;
      const acceleration = (net * 10) / total;
      const option = (value: number) => tex`$${twoFigures(Math.abs(value))}\ \mathrm{m/s^2}$`;
      return {
        pt: [masses],
        answer: option(acceleration),
        mistakes: [
          [
            option((net * 10) / middle),
            tex`toma $T=Mg$, como si las masas laterales estuvieran en equilibrio.`,
          ],
          [
            option((net * 10) / (2 * side)),
            tex`divide la fuerza neta solo entre las masas laterales. $M_3$ también se acelera.`,
          ],
          [
            tex`$0{,}0\ \mathrm{m/s^2}$`,
            tex`supone equilibrio, que solo se da si $M_3$ es igual a la suma de las otras dos.`,
          ],
          [tex`$10\ \mathrm{m/s^2}$`, "es una caída libre, sin hilos."],
        ],
        solution: tex`
**La relación entre los movimientos.** Los hilos son inextensibles y las poleas están fijas. Si $M_3$ sube una distancia $x$, cada masa lateral baja la misma distancia $x$. Las tres aceleraciones tienen el mismo módulo. Se toma $a$ positiva cuando $M_3$ sube.

**Las tensiones.** Las poleas y los hilos no tienen masa y no hay fricción, así que la tensión es la misma en todo un hilo. Las masas laterales son iguales y se mueven igual, por lo que los dos hilos tienen la misma tensión $T$.

**Segunda ley para cada masa.** Sea $M$ el valor de cada masa lateral. Sobre ella actúan el peso y un hilo:

$$Mg-T=Ma$$

Sobre $M_3$ actúan los dos hilos y su peso:

$$2T-M_3g=M_3a$$

**La aceleración.** De la primera ecuación, $T=M(g-a)$. Se pone en la segunda:

$$2M(g-a)-M_3g=M_3a\quad\Rightarrow\quad a=\frac{2M-M_3}{2M+M_3}\,g$$

$$a=\frac{${num(2 * side, 1)}-${num(middle, 1)}}{${num(2 * side, 1)}+${num(middle, 1)}}\,(10\un{m/s^2})\approx${num(acceleration, 1)}\un{m/s^2}$$

${net > 0 ? tex`El signo es positivo: $M_3$ sube.` : tex`El signo es negativo: $M_3$ pesa más que las otras dos juntas y baja. El módulo es $${num(-acceleration, 1)}\un{m/s^2}$.`}

**Comprobación.** Visto como un solo sistema, la fuerza neta es la diferencia de los pesos, $(2M-M_3)g$, y mueve la masa total, $2M+M_3$.`,
      };
    },
  }),

  // What friction takes from a particle in one turn.
  family({
    question: "2022-2/mc8a",
    printed: { mass: 0.2, radius: 0.8, friction: 0.02, speed: 10 },
    others: [
      { mass: 0.4, radius: 0.5, friction: 0.05, speed: 5 },
      { mass: 0.5, radius: 0.5, friction: 0.1, speed: 4 },
      { mass: 0.3, radius: 1, friction: 0.05, speed: 6 },
    ],
    write({ mass, radius, friction, speed }) {
      const force = friction * mass * 10;
      const path = 2 * 3.1 * radius;
      const lost = force * path;
      const start = (mass * speed ** 2) / 2;
      const energy = (value: number) => tex`${num(value, 2)}\ \mathrm J`;
      const option = (work: number, kinetic: number) =>
        `$W=${work ? "-" : ""}${energy(work)}$, $K=${energy(kinetic)}$`;
      return {
        pt: [
          `m=${num(mass, 2)}`,
          `R=${num(radius, 2)}`,
          tex`\mu=${num(friction, 2)}`,
          tex`$${speed}\ \mathrm{m/s}$`,
        ],
        answer: option(lost, start - lost),
        mistakes: [
          [
            option(0, start),
            "supone que el trabajo se cancela al cerrar la vuelta. Eso vale para una fuerza conservativa, y la fricción siempre va contra el movimiento.",
          ],
          [
            option(lost, start + lost),
            "suma el trabajo con el signo contrario. La fricción quita energía.",
          ],
          [
            option(force * 2 * radius, start - force * 2 * radius),
            "multiplica la fricción por el diámetro en vez del largo de la circunferencia.",
          ],
          [
            option(lost, 2 * start - lost),
            tex`usa $mv_0^2$ como energía cinética inicial. Falta el factor $\frac12$.`,
          ],
        ],
        solution: tex`
Se halla el trabajo de la fricción en una vuelta. El teorema del trabajo y la energía dice cuánta energía cinética queda.

**Fricción.** La mesa es horizontal, así que la normal es igual al peso, $N=mg$. La fricción cinética tiene módulo constante:

$$f=\mu mg=${num(friction, 2)}\cdot${num(mass, 2)}\cdot10=${num(force, 2)}\ \mathrm N$$

**Trabajo.** En cada tramo de la circunferencia la fricción apunta en contra del movimiento. Como $f$ es constante, al sumar toda la vuelta queda $W=-f\,d$, con $d$ la longitud recorrida:

$$d=2\pi R=2\,(3{,}1)(${num(radius, 2)})=${num(path, 2)}\ \mathrm m$$

$$W=-(${num(force, 2)})(${num(path, 2)})\ \mathrm J\approx-${energy(lost)}$$

**Energía cinética inicial.**

$$K_0=\frac12mv_0^2=\frac12(${num(mass, 2)})(${speed})^2=${energy(start)}$$

**Energía cinética final.** El peso y la normal son verticales, y la fuerza que mantiene el círculo apunta al centro. Las tres son perpendiculares a la velocidad y no hacen trabajo. Solo cuenta la fricción:

$$K=K_0+W\approx${num(start, 2)}-${num(lost, 2)}=${energy(start - lost)}$$

**Comprobación.** La fricción solo puede quitar energía: $W<0$ y $K<K_0$.`,
      };
    },
  }),

  // How high two pendulums rise once they stick together.
  family({
    question: "2024-2/mc5a",
    printed: { first: 2, second: 1 },
    others: [
      { first: 1, second: 2 },
      { first: 3, second: 1 },
      { first: 3, second: 2 },
    ],
    write({ first, second }) {
      const both = first + second;
      const option = (top: number, bottom: number) => `$h=${times(top, bottom, "H")}$`;
      const m1 = times(first, 1, "M");
      const m2 = times(second, 1, "M");
      return {
        pt: [`m_1=${m1}`, `m_2=${m2}`],
        answer: option(first ** 2, both ** 2),
        mistakes: [
          [
            option(first, both),
            "iguala la energía del inicio con la del final. El choque pierde energía.",
          ],
          [
            option(second ** 2, both ** 2),
            tex`intercambia las masas: pone $m_2$ a moverse antes del choque.`,
          ],
          [
            option(1, 1),
            tex`supone que las dos masas suben con la velocidad que traía $m_1$. En el choque esa velocidad baja.`,
          ],
          [
            option(second, both),
            "intercambia las masas y además supone que el choque no pierde energía.",
          ],
        ],
        solution: tex`
El movimiento tiene tres etapas, y en cada una se conserva algo distinto.

**Bajada.** La tensión es perpendicular a la velocidad y no hace trabajo. Se conserva la energía mecánica de $m_1$, que parte del reposo:

$$m_1gH=\frac12m_1v^2\quad\Rightarrow\quad v=\sqrt{2gH}$$

**Choque.** Las masas quedan juntas, así que se pierde energía. El choque es muy corto y ocurre en el punto más bajo, donde el hilo y el peso son verticales. No hay fuerza externa horizontal, y se conserva el momento lineal horizontal:

$$${m1}\,v=(${m1}+${m2})\,v'\quad\Rightarrow\quad v'=\frac{${first}}{${both}}\,v$$

**Subida.** Otra vez se conserva la energía mecánica, ahora de las dos masas, que se detienen a la altura $h$:

$$\frac12(${both}M)v'^2=(${both}M)gh$$

$$h=\frac{v'^2}{2g}=\left(\frac{${first}}{${both}}\right)^2\frac{v^2}{2g}=${times(first ** 2, both ** 2, "H")}$$

**Comprobación.** La energía al final es $${both}Mgh=${times(first ** 2, both, "MgH")}$, menor que la inicial, $${times(first, 1, "MgH")}$. El choque inelástico pierde la diferencia.`,
      };
    },
  }),

  // The work of a force along a parabola.
  family({
    question: "2023-2/mc5a",
    printed: { x: 4, y: 3 },
    others: [
      { x: 8, y: 3 },
      { x: 4, y: 9 },
      { x: 12, y: 6 },
    ],
    write({ x, y }) {
      const alongX = x / 4;
      const alongY = y / 3;
      const work = (top: number, bottom = 1) => times(top, bottom, "ac^3");
      const option = (top: number, bottom = 1) => `$W=${work(top, bottom)}$`;
      return {
        pt: [tex`${x}xy\hat x+${y}y^2\hat y`],
        answer: option(alongX + alongY),
        mistakes: [
          [option(alongX), tex`es solo la integral en $x$. Falta la de $F_y$.`],
          [option(alongY), tex`es solo la integral en $y$. Falta la de $F_x$.`],
          [
            option(x + y, 3),
            tex`va por la recta $y=x$. Esta fuerza no es conservativa, así que el camino importa.`,
          ],
          [option(x + y), "multiplica la fuerza final por el desplazamiento, sin integrar."],
        ],
        solution: tex`
El trabajo es la integral de la fuerza a lo largo del camino. Con $\dd\mathbf r=\dd x\,\hat x+\dd y\,\hat y$ se separa en dos:

$$W=\int\mathbf F\cdot\dd\mathbf r=\int F_x\,\dd x+\int F_y\,\dd y$$

La partícula va de $(0,0)$ a $(c,c)$, así que $x$ y $y$ van de $0$ a $c$.

**Integral en $x$.** $F_x=${x}axy$ depende también de $y$. Sobre la trayectoria $y=x^2/c$:

$$\int_0^c${x}a\,x\,\frac{x^2}{c}\,\dd x=\frac{${x}a}{c}\int_0^cx^3\,\dd x$$

$$=\frac{${x}a}{c}\cdot\frac{c^4}{4}=${work(alongX)}$$

**Integral en $y$.** $F_y=${y}ay^2$ solo depende de $y$, y no hace falta reemplazar nada:

$$\int_0^c${y}a\,y^2\,\dd y=${y}a\cdot\frac{c^3}{3}=${work(alongY)}$$

**Suma.**

$$W=${work(alongX)}+${work(alongY)}=${work(alongX + alongY)}$$

**Comprobación.** La fuerza es $a$ por una longitud al cuadrado, y el trabajo es $a$ por una longitud al cubo.`,
      };
    },
  }),

  // The gravity on the surface against that inside the Earth, at r = top R / under.
  family({
    question: "2022-1/mc2a",
    printed: { top: 1, under: 2 },
    others: [
      { top: 1, under: 3 },
      { top: 2, under: 3 },
      { top: 3, under: 4 },
    ],
    write({ top, under }) {
      const place = `${top === 1 ? "" : top}R/${under}`;
      const option = (power: number) => `$${ratio(under ** power, top ** power)}$`;
      const answer = ratio(under, top);
      return {
        pt: [`$${place}$`, `${place})$`],
        answer: option(1),
        mistakes: [
          [
            option(2),
            "compara solo las áreas de las dos esferas. La masa que atrae también cambia.",
          ],
          [
            option(3),
            "compara solo las masas que atraen. Falta la distancia al centro, que también cambia.",
          ],
          [
            `$${ratio(top, under)}$`,
            "es el cociente al revés. En la superficie la fuerza es mayor que adentro.",
          ],
          [
            `$${ratio(top ** 2, under ** 2)}$`,
            "usa la ley de afuera, con toda la masa. Las capas que quedan por encima de la partícula no la atraen.",
          ],
        ],
        solution: tex`
Llamamos $M$ a la masa de la Tierra, $m$ a la de la partícula y $G$ a la constante de gravitación. El punto $r=${place}$ está dentro de la Tierra. Por el teorema de las cáscaras de Newton, las capas que quedan por fuera de la partícula no ejercen fuerza sobre ella, y las de adentro atraen como si su masa estuviera en el centro.

**Masa que atrae.** Solo cuenta la masa $M(r)$ de la esfera de radio $r$. La densidad es uniforme, así que la masa va con el volumen:

$$M(r)=\frac{M}{\frac43\pi R^3}\cdot\frac43\pi r^3=M\,\frac{r^3}{R^3}$$

**Fuerza en el interior.** Se reemplaza en la ley de gravitación:

$$F(r)=\frac{G\,M(r)\,m}{r^2}=\frac{GMm}{R^3}\,r$$

Dentro de la Tierra la fuerza es proporcional a $r$.

**El cociente.** La fórmula vale hasta la superficie, $r=R$. El factor $GMm/R^3$ se cancela:

$$\frac{F(R)}{F(${place})}=\frac{R}{${place}}=${answer}$$

**Comprobación.** En el centro la fórmula da $F=0$, como pide la simetría. En $r=R$ da $GMm/R^2$, igual que la fórmula de afuera.`,
      };
    },
  }),

  // The escape speed of a planet, from the gravity on Earth.
  family({
    question: "2021-3/mc4a",
    printed: { radius: 2, mass: 1 },
    others: [
      { radius: 2, mass: 9 },
      { radius: 8, mass: 2 },
      { radius: 3, mass: 24 },
    ],
    write({ radius, mass }) {
      const option = (top: number, bottom: number) => `$${rootOf(top, bottom, "R_0g_0")}$`;
      const massText = `${mass === 1 ? "" : mass}M_0`;
      const gravity = ratio(mass, radius ** 2);
      return {
        pt: [`$R=${radius}R_0$`, `$M=${massText}$`],
        answer: option(2 * mass, radius),
        mistakes: [
          [option(2, 1), "es la velocidad de escape de la Tierra, no la de este planeta."],
          [
            option(mass, radius),
            "es la velocidad de una órbita circular junto a la superficie. Para escapar hace falta el doble de energía.",
          ],
          [
            option(2 * radius, 1),
            tex`usa $\sqrt{2gR}$ con la gravedad de la Tierra. La de este planeta es $${gravity}\,g_0$.`,
          ],
          [
            option(2 * radius, mass),
            "pone la razón entre el radio y la masa al revés. Con más masa es más difícil escapar.",
          ],
        ],
        solution: tex`
Después del lanzamiento solo actúa la gravedad, que es conservativa. La energía mecánica se conserva.

**La condición de escape.** Con la velocidad mínima, la partícula llega al infinito justo sin velocidad. Allí la energía potencial $-GMm/r$ también es cero, así que la energía total es cero. En la superficie, $r=R$:

$$\frac12mv^2-\frac{GMm}{R}=0\quad\Rightarrow\quad v=\sqrt{\frac{2GM}{R}}$$

**Los datos de este planeta.** Con $M=${massText}$ y $R=${radius}R_0$,

$$v=\sqrt{\frac{2G(${massText})}{${radius}R_0}}=\sqrt{${ratio(2 * mass, radius)}\cdot\frac{GM_0}{R_0}}$$

**En términos de $g_0$.** En la superficie de la Tierra, el peso de un cuerpo es la atracción gravitatoria:

$$mg_0=\frac{GM_0m}{R_0^2}\quad\Rightarrow\quad\frac{GM_0}{R_0}=R_0g_0$$

Al reemplazar,

$$v=\sqrt{${ratio(2 * mass, radius)}\,R_0g_0}${rootOf(2 * mass, radius, "R_0g_0").startsWith(tex`\sqrt{\dfrac`) ? "" : `=${rootOf(2 * mass, radius, "R_0g_0")}`}$$

**Comprobación.** La velocidad de escape de la Tierra es $\sqrt{2R_0g_0}$. La de este planeta es $\sqrt{M/R}=\sqrt{${ratio(mass, radius)}}$ veces esa, con $M$ y $R$ medidos en los de la Tierra.`,
      };
    },
  }),
];

/** The square root of a ratio of something, with the squares outside: `2\sqrt{2x}`. */
function rootOf(top: number, bottom: number, unit: string): string {
  const [whole, under = "1"] = ratio(top, bottom).split("/") as [string, string?];
  const [above, inside] = withoutSquares(Number(whole));
  const [below, left] = withoutSquares(Number(under));
  if (left !== 1) return tex`\sqrt{\dfrac{${whole}}{${under}}${unit}}`;
  return tex`${times(above, below, "")}\sqrt{${times(inside, 1, unit)}}`;
}

/** What comes out of the square root of a whole number, and what stays: 12 is [2, 3]. */
function withoutSquares(value: number): [outside: number, inside: number] {
  let [outside, inside] = [1, value];
  for (let factor = 2; factor ** 2 <= inside; factor++) {
    while (inside % factor ** 2 === 0) {
      inside /= factor ** 2;
      outside *= factor;
    }
  }
  return [outside, inside];
}
