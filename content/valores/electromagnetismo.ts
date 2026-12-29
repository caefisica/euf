import { family, num, plain, power, ratio, times, twoFigures } from "../../build/values.ts";

const tex = String.raw;

/** What two polarisers let through at each angle, and the square and value of its cosine. */
const POLARISERS: Record<number, { through: string; square: string; cosine: string }> = {
  0: { through: "I_0/2", square: "1", cosine: "1" },
  30: { through: "3I_0/8", square: tex`\frac34`, cosine: tex`\frac{\sqrt3}2` },
  45: { through: "I_0/4", square: tex`\frac12`, cosine: tex`\frac{\sqrt2}2` },
  60: { through: "I_0/8", square: tex`\frac14`, cosine: tex`\frac12` },
  90: { through: "0", square: "0", cosine: "0" },
};

const PT_PARTS: Record<number, string> = {
  2: "metade",
  3: "um terço",
  4: "um quarto",
  5: "um quinto",
};

const ES_PARTS: Record<number, string> = {
  2: "la mitad",
  3: "un tercio",
  4: "un cuarto",
  5: "un quinto",
};

export const electromagnetismo = [
  // The resistance of a wire once stretched.
  family({
    question: "2024-1/em4a",
    printed: { top: 2, bottom: 1 },
    others: [
      { top: 3, bottom: 1 },
      { top: 5, bottom: 1 },
      { top: 3, bottom: 2 },
    ],
    write({ top, bottom }) {
      const length = times(top, bottom, "L_0");
      const option = (over: number, under: number) => `$R=${times(over, under, "R_0")}$`;
      return {
        pt: [`L=${length}`],
        answer: option(top ** 2, bottom ** 2),
        mistakes: [
          [
            option(top, bottom),
            "cambia solo la longitud. Al estirarse, el alambre también se vuelve más delgado.",
          ],
          [
            option(1, 1),
            "supone que los dos cambios se compensan. Los dos hacen crecer la resistencia.",
          ],
          [
            option(bottom, top),
            "cambia solo el área, y además al revés: menos área es más resistencia.",
          ],
          [
            option(bottom ** 2, top ** 2),
            "es el cociente al revés. Un alambre más largo resiste más.",
          ],
        ],
        solution: tex`
La resistencia de un alambre de longitud $L$, área de sección $A$ y resistividad $\rho$ es $R=\rho L/A$. Al inicio vale $R_0=\rho L_0/A_0$. Al estirarlo cambian la longitud y también el área.

**La nueva área.** El volumen es la longitud por el área, y no cambia:

$$L_0A_0=LA\quad\Rightarrow\quad A=\frac{L_0}{L}A_0=${times(bottom, top, "A_0")}$$

**La nueva resistencia.** Crece por la longitud y crece otra vez por el área:

$$R=\rho\frac{L}{A}=\frac{L}{L_0}\cdot\frac{A_0}{A}\cdot\rho\frac{L_0}{A_0}=\frac{${top}}{${bottom}}\cdot\frac{${top}}{${bottom}}\,R_0$$

$$R=${times(top ** 2, bottom ** 2, "R_0")}$$

**Comprobación.** Con el volumen $\mathcal V$ fijo, $R=\rho L^2/\mathcal V$. La resistencia crece con el cuadrado de la longitud.`,
      };
    },
  }),

  // The most energy two capacitors in series can hold.
  family({
    question: "2024-1/em7a",
    printed: { n: 2 },
    others: [{ n: 3 }, { n: 4 }, { n: 5 }],
    write({ n }) {
      const energy = (top: number, bottom: number) => times(top, bottom, "CV_0^2");
      const option = (top: number, bottom: number) => `$U=${energy(top, bottom)}$`;
      return {
        pt: [`C_2=${n}C`],
        answer: option(n + 1, 2 * n),
        mistakes: [
          [
            option(n + 1, 2),
            tex`pone $V_0$ en los dos capacitores a la vez. Con la misma carga no pueden tener la misma tensión.`,
          ],
          [option(1, 2), "cuenta solo la energía del primer capacitor."],
          [
            option(n, 2 * (n + 1)),
            tex`pone $V_0$ entre los extremos del conjunto. El límite es para cada capacitor, no para la suma.`,
          ],
          [
            option(n * (n + 1), 2),
            tex`lleva $C_2$ hasta $V_0$. Mucho antes ya se rompió $C_1$, que recibe $${n}$ veces más tensión.`,
          ],
        ],
        solution: tex`
La energía crece con la tensión, así que hay que subir la tensión del conjunto hasta que uno de los dos capacitores llegue a $V_0$.

**El reparto de la tensión.** Entre los dos capacitores hay un tramo de cable aislado, sin carga neta. Por eso, en serie, los dos tienen la misma carga $Q$. Con $V=Q/C$ en cada uno,

$$V_1=\frac{Q}{C},\qquad V_2=\frac{Q}{${n}C}=\frac{V_1}{${n}}$$

**El límite.** El de menor capacitancia recibe la mayor tensión y llega primero a $V_0$. En ese momento,

$$V_1=V_0,\qquad V_2=\frac{V_0}{${n}}$$

**La energía.** Cada capacitor guarda $\frac12C_iV_i^2$:

$$U=\frac12CV_0^2+\frac12(${n}C)\left(\frac{V_0}{${n}}\right)^2$$

$$U=\frac12CV_0^2+\frac1{${2 * n}}CV_0^2=${energy(n + 1, 2 * n)}$$

**Comprobación.** La capacitancia equivalente es $\frac{${n}}{${n + 1}}C$ y la tensión total, $\frac{${n + 1}}{${n}}V_0$:

$$U=\frac12\cdot\frac{${n}}{${n + 1}}C\cdot\frac{${(n + 1) ** 2}}{${n ** 2}}V_0^2=${energy(n + 1, 2 * n)}$$`,
      };
    },
  }),

  // The time a capacitor takes to keep a part of its charge.
  family({
    question: "2024-2/em2a",
    printed: { n: 2, pt: "a metade", es: "la mitad" },
    others: [
      { n: 3, pt: "um terço", es: "un tercio" },
      { n: 4, pt: "um quarto", es: "un cuarto" },
      { n: 10, pt: "um décimo", es: "un décimo" },
    ],
    write({ n, pt, es }) {
      return {
        pt: [`${pt} de sua carga`],
        es: [`${es} de su carga`],
        hints: [`$Q_0/${n}$`],
        answer: tex`$t=RC\ln${n}$`,
        mistakes: [
          [
            tex`$t=\dfrac12RC\ln${n}$`,
            tex`es el instante en que la energía, que va como $Q^2$, llega a $1/${n}$ de su valor inicial.`,
          ],
          [
            `$t=${times(n - 1, n, "RC")}$`,
            "supone que la corriente se queda en su valor inicial. La corriente baja junto con la carga.",
          ],
          [
            tex`$t=RC\ln\dfrac{${n}}{${n - 1}}$`,
            tex`es el instante en que el capacitor pierde $1/${n}$ de su carga. Se pide cuándo le queda esa parte.`,
          ],
          [tex`$t=2RC\ln${n}$`, tex`usa $e^{-t/2RC}$. La constante de tiempo es $RC$.`],
        ],
        solution: tex`
Primero hallamos cómo decae la carga $Q(t)$ y después el instante en que vale $Q_0/${n}$.

**La ecuación.** Por la ley de mallas, la tensión del capacitor es la misma que la del resistor:

$$\frac QC=RI$$

La corriente $I$ sale del capacitor, así que es la carga que este pierde por segundo, $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}$$

**La solución.** Separamos las variables e integramos desde $t=0$, cuando la carga es $Q_0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac{1}{RC}\int_0^t\dd t'$$

$$\ln\frac{Q}{Q_0}=-\frac{t}{RC}\quad\Rightarrow\quad Q(t)=Q_0\,e^{-t/RC}$$

**El instante.** Pedimos $Q=Q_0/${n}$:

$$e^{-t/RC}=\frac1{${n}}$$

Tomamos el logaritmo de los dos lados, con $\ln\frac1{${n}}=-\ln${n}$:

$$-\frac{t}{RC}=-\ln${n}\quad\Rightarrow\quad t=RC\ln${n}$$

**Comprobación.** En un tiempo $RC$ queda $1/e\approx0{,}37$ de la carga. $1/${n}$ es ${n > 2 ? "menos" : "más"} que eso, así que se alcanza ${n > 2 ? "después" : "antes"} de $RC$, y $\ln${n}\approx${num(Math.log(n), 2)}$.`,
      };
    },
  }),

  // Where the charge of a hollow conductor goes.
  family({
    question: "2025-1/em5a",
    printed: { inside: -6, cube: 18 },
    others: [
      { inside: -3, cube: 15 },
      { inside: 5, cube: 13 },
      { inside: -8, cube: 26 },
    ],
    write({ inside, cube }) {
      const micro = (value: number) => tex`${num(value, 1)}\ \mu\mathrm C`;
      const option = (cavity: number, face: number) =>
        tex`$q_C=${micro(cavity)};\ \ q_F=${micro(face)}$`;
      const cavity = -inside;
      const outside = cube - cavity;
      const taken = cavity < 0 ? `(${num(cavity, 1)})` : num(cavity, 1);
      return {
        pt: [`q=${num(inside, 1)}`, `Q=${num(cube, 1)}`],
        answer: option(cavity, outside / 6),
        mistakes: [
          [
            option(inside, outside / 6),
            tex`le pone a la cavidad el signo de $q$. La carga que atrae es la contraria.`,
          ],
          [
            option(cavity, cube / 6),
            tex`reparte toda la carga $Q$ entre las caras. Una parte está en la cavidad.`,
          ],
          [
            option(cavity, (cube - inside) / 6),
            tex`resta $q$ en vez de $q_C$ para hallar la carga de afuera.`,
          ],
          [
            option(inside, cube / 6),
            tex`le pone a la cavidad el signo de $q$ y reparte toda la carga $Q$ entre las caras.`,
          ],
        ],
        solution: tex`
En un conductor en equilibrio el campo es cero dentro del metal. Si no lo fuera, las cargas libres se moverían. Con la ley de Gauss, eso dice dónde está cada carga.

**Superficie de la cavidad.** Tomamos una superficie cerrada dentro del metal, alrededor de la cavidad. Ahí $\mathbf E=0$, así que el flujo es cero y la carga total encerrada también. Encierra la carga $q$ y la de la superficie de la cavidad:

$$q+q_C=0\quad\Rightarrow\quad q_C=-q=${micro(cavity)}$$

**Caras del cubo.** El conductor tiene carga $Q$ en total, y toda está en sus superficies. En la externa queda

$$Q-q_C=${num(cube, 1)}-${taken}=${micro(outside)}$$

El metal aísla la superficie externa de lo que pasa en la cavidad, y las seis caras del cubo son equivalentes. Esa carga se reparte por igual entre ellas:

$$q_F=\frac{${micro(outside)}}{6}=${micro(outside / 6)}$$

**Comprobación.** La cavidad y las seis caras suman la carga del conductor: $${num(cavity, 1)}+6\times${num(outside / 6, 1)}=${num(cube, 1)}$.`,
      };
    },
  }),

  // The voltage across an artery in a magnetic field.
  family({
    question: "2023-2/em7a",
    printed: { d: 8, v: 60, B: 0.2 },
    others: [
      { d: 5, v: 40, B: 0.3 },
      { d: 6, v: 50, B: 0.5 },
      { d: 4, v: 30, B: 0.2 },
    ],
    write({ d, v, B }) {
      const volts = (v / 100) * B * (d / 1000);
      const milli = volts * 1000;
      const inMilli = (value: number) => tex`$${twoFigures(value)}\un{mV}$`;
      const inMicro = (value: number) => tex`$${twoFigures(value)}\,\mathrm{\mu V}$`;
      return {
        pt: [`d=${num(d, 1)}`, `v=${v}`, `B=${num(B, 2)}`],
        answer: inMilli(milli),
        mistakes: [
          [
            inMilli(10 * milli),
            tex`pierde una potencia de diez al convertir. $1\un{cm/s}$ es $10^{-2}\un{m/s}$.`,
          ],
          [
            inMilli(milli / 2),
            "usa el radio. El voltaje es entre las dos paredes, y ahí va el diámetro.",
          ],
          [
            inMicro(100 * milli),
            tex`divide entre diez de más al convertir. $1\un{mm}$ es $10^{-3}\un{m}$.`,
          ],
          [
            inMicro(milli),
            tex`tiene el número correcto y la unidad equivocada. $10^{-3}\un{V}$ es $1\un{mV}$.`,
          ],
        ],
        solution: tex`
Es el efecto Hall. Los iones se mueven con la sangre dentro de un campo magnético, y la fuerza $q\,\vec v\times\vec B$ los desvía.

**La dirección.** Con la velocidad hacia la derecha y el campo hacia adentro de la página, los iones positivos van hacia la pared de arriba y los negativos hacia la de abajo. Entre las paredes crece un campo eléctrico que se opone a la acumulación.

**El equilibrio.** La acumulación se detiene cuando la fuerza eléctrica iguala a la magnética. Ahí el voltaje es el máximo:

$$qE=qvB\quad\Rightarrow\quad E=vB$$

**El voltaje.** Entre las paredes hay una distancia $d$, así que $V=Ed=vBd$. Usamos la velocidad máxima, porque se pide la mayor diferencia de potencial. Los datos en el SI son $v=${num(v / 100, 2)}\un{m/s}$ y $d=${num(d, 1)}\times10^{-3}\un{m}$:

$$V=(${num(v / 100, 2)}\un{m/s})(${num(B, 2)}\un{T})(${num(d, 1)}\times10^{-3}\un{m})$$

$$V=${power(volts)}\un{V}=${twoFigures(milli)}\un{mV}$$

**Comprobación.** La carga $q$ se cancela, así que da lo mismo que los iones lleven una o dos cargas elementales.`,
      };
    },
  }),

  // The work of a field that falls as the distance.
  family({
    question: "2025-2/em3a",
    printed: { n: 2 },
    others: [{ n: 3 }, { n: 4 }, { n: 5 }],
    write({ n }) {
      const reach = times(n - 1, 1, "r");
      return {
        pt: [`$${n}r$`],
        answer: tex`$W=kq\ln${n}$`,
        mistakes: [
          [
            `$W=${times(n - 1, 1, "kq")}$`,
            "toma la fuerza constante e igual a la inicial. La fuerza baja en el camino.",
          ],
          [
            `$W=${times(n - 1, n, "kq")}$`,
            "toma la fuerza constante e igual a la final, que es la menor de todas.",
          ],
          [
            tex`$W=2\pi kq\ln${n}$`,
            tex`agrega un $2\pi$ que no está. El campo ya viene dado con la constante $k$.`,
          ],
          [
            tex`$W=kq\ln${n - 1}$`,
            tex`pone en el logaritmo la distancia recorrida, $${reach}$, en vez de la final, $${n}r$.`,
          ],
        ],
        solution: tex`
El trabajo es la integral de la fuerza $q\mathbf E$ a lo largo del camino:

$$W=q\int\mathbf E\cdot\dd\boldsymbol\ell$$

**El desplazamiento.** El campo es radial, así que $\mathbf E\cdot\dd\boldsymbol\ell=E\,\dd r'$. Solo cuenta lo que la carga se aleja del origen. El trabajo es el mismo por cualquier camino entre los dos puntos.

**La integral.** El campo cambia con la distancia y no puede salir de la integral. Usamos $r'$ para la distancia que varía. La primitiva de $1/r'$ es $\ln r'$:

$$W=q\int_r^{${n}r}\frac{k}{r'}\,\dd r'=kq\left(\ln${n}r-\ln r\right)$$

La resta de logaritmos es el logaritmo del cociente:

$$W=kq\ln\frac{${n}r}{r}=kq\ln${n}$$

El resultado no depende de $r$: solo importa el cociente de las distancias.

**Comprobación.** La fuerza baja de $kq/r$ a $kq/(${n}r)$ en un tramo de longitud $${reach}$. El trabajo tiene que estar entre $${times(n - 1, n, "kq")}$ y $${times(n - 1, 1, "kq")}$, y $\ln${n}\approx${num(Math.log(n), 2)}$ cumple.`,
      };
    },
  }),

  // The thinnest layer that does not reflect.
  family({
    question: "2020-2/em5a",
    printed: { index: 1.3, wavelength: 520 },
    others: [
      { index: 1.25, wavelength: 600 },
      { index: 1.4, wavelength: 616 },
      { index: 1.2, wavelength: 432 },
    ],
    write({ index, wavelength }) {
      const inside = wavelength / index;
      const option = (value: number) => `${Math.round(value)} nm`;
      const n = num(index, 2);
      return {
        pt: [plain(n), `${wavelength} nm`],
        answer: option(inside / 4),
        mistakes: [
          [
            option(wavelength / 4),
            "usa la longitud de onda en el aire. Dentro de la capa es más corta.",
          ],
          [
            option(inside / 2),
            "cuenta una sola inversión. Los dos reflejos se invierten, y con este espesor se refuerzan.",
          ],
          [
            option(wavelength / 2),
            "cuenta una sola inversión y además usa la longitud de onda en el aire.",
          ],
          [
            option(inside),
            "es la longitud de onda dentro de la capa. Con este espesor los reflejos se refuerzan.",
          ],
        ],
        solution: tex`
**Los dos reflejos.** Una parte de la luz se refleja en la superficie de la capa, y otra entra y se refleja en el vidrio. Para que no haya reflexión, las dos deben cancelarse.

**Las inversiones.** Un reflejo se invierte cuando la luz llega a un medio con índice mayor. Los índices crecen en el camino: aire (1,00), capa (${plain(n)}) y vidrio (1,50). Los dos reflejos se invierten, y eso no crea diferencia entre ellos.

**La diferencia de camino.** Solo cuenta el recorrido extra del segundo reflejo. A incidencia normal, atraviesa la capa de ida y de vuelta: $2e$, donde $e$ es el espesor. Dentro de la capa, la longitud de onda es $\lambda/n$. Las ondas se cancelan si el recorrido extra es un número impar de medias longitudes de onda:

$$2e=\left(m+\frac12\right)\frac\lambda n,\qquad m=0,1,2,\dots$$

**El espesor mínimo.** Corresponde a $m=0$:

$$2e=\frac\lambda{2n}\quad\Rightarrow\quad e=\frac\lambda{4n}$$

$$e=\frac{${wavelength}\un{nm}}{4(${n})}=${Math.round(inside / 4)}\un{nm}$$

**Comprobación.** Dentro de la capa, $\lambda/n=${wavelength}/${n}=${Math.round(inside)}\un{nm}$. El recorrido de ida y vuelta es $${Math.round(inside / 2)}\un{nm}$, justo media longitud de onda.`,
      };
    },
  }),

  // The angle between two polarisers, from the light that gets through.
  family({
    question: "2026-1/em8a",
    printed: { angle: 30 },
    others: [{ angle: 45 }, { angle: 60 }],
    write({ angle }) {
      const { through, square, cosine } = POLARISERS[angle]!;
      const option = (degrees: number) => tex`$${degrees}^\circ$`;
      const wrong = [0, 30, 45, 60, 90].filter((one) => one !== angle);
      return {
        pt: [`$${through}$`],
        answer: option(angle),
        mistakes: wrong.map((one) => [
          option(one),
          one === 90 - angle
            ? tex`confunde el seno con el coseno. Con ese ángulo saldría $${POLARISERS[one]!.through}$.`
            : one === 60 && angle === 45
              ? tex`olvida que el primer polarizador deja pasar solo la mitad. Con ese ángulo saldría $${POLARISERS[one]!.through}$.`
              : one === 90
                ? "con los ejes perpendiculares no pasa nada de luz."
                : tex`con ese ángulo saldría $${POLARISERS[one]!.through}$.`,
        ]),
        solution: tex`
Un polarizador deja pasar solo la componente del campo a lo largo de su eje, $E\cos\alpha$, donde $\alpha$ es el ángulo entre el campo y el eje. La intensidad va con el cuadrado del campo, y eso da la ley de Malus: $I'=I\cos^2\alpha$.

**Primer polarizador.** La luz no polarizada tiene todas las direcciones por igual, y el promedio de $\cos^2\alpha$ es $\dfrac12$. Sale luz polarizada en $x$ con intensidad

$$I_1=\frac{I_0}2$$

**Segundo polarizador.** La luz llega polarizada en $x$ y el eje forma un ángulo $\theta$ con esa dirección. Por la ley de Malus,

$$I=\frac{I_0}2\cos^2\theta=${through}$$

Se multiplica por $2/I_0$ y se toma la raíz positiva, porque el ángulo entre dos ejes no pasa de $90^\circ$:

$$\cos^2\theta=${square}\quad\Rightarrow\quad\cos\theta=${cosine}$$

Entonces $\theta=${angle}^\circ$.

**Comprobación.** La mayor intensidad posible es $I_0/2$, con los ejes paralelos. Con los ejes perpendiculares no pasa nada. Lo que sale, $${through}$, está entre los dos.`,
      };
    },
  }),

  // When the capacitor of an RC circuit holds a given part of the resistor's voltage.
  family({
    question: "2024-1/em8a",
    printed: { top: 1, under: 2, pt: "à metade da", es: "a la mitad de la" },
    others: [
      { top: 1, under: 3, pt: "a um terço da", es: "a un tercio de la" },
      { top: 2, under: 1, pt: "ao dobro da", es: "al doble de la" },
      { top: 3, under: 1, pt: "ao triplo da", es: "al triple de la" },
    ],
    write({ top, under, pt, es }) {
      const sum = top + under;
      const log = (above: number, below: number) => {
        const [a, b] = ratio(above, below).split("/");
        return b ? tex`\ln\left(\dfrac{${a}}{${b}}\right)` : tex`\ln(${a})\,`;
      };
      const option = (above: number, below: number) => `$t=${log(above, below)}RC$`;
      const part = (value: string) =>
        under === 1 ? `${top}${value}` : tex`\frac{${value}}{${under}}`;
      return {
        pt: [`é igual ${pt} diferença`],
        es: [`es igual ${es} diferencia`],
        hints: [`V_C=${top === 1 ? "" : top}V_R${under === 1 ? "" : `/${under}`}`],
        answer: option(sum, under),
        mistakes: [
          [
            option(under, sum),
            "pierde el signo del exponente. Ese logaritmo es negativo, y daría un tiempo anterior al cierre del circuito.",
          ],
          [
            option(sum, top),
            "confunde las dos tensiones: en ese instante la relación entre ellas es la contraria.",
          ],
          [option(2, 1), "es el instante en que las dos tensiones son iguales."],
          [
            option(under, top),
            tex`iguala $e^{-t/RC}$ a $V_C/V_R$. Lo que vale esa exponencial es $V_R/\mathcal E$.`,
          ],
        ],
        solution: tex`
Primero se halla cuánto vale la tensión del capacitor en ese instante, y después el tiempo que tarda en llegar a ese valor.

**Las tensiones.** El capacitor y el resistor están en serie con la fuente, así que por la ley de mallas $V_C+V_R=\mathcal E$. La condición es $V_C=${part("V_R")}$. De las dos,

$$V_C=\frac{${top}}{${sum}}\,\mathcal E,\qquad V_R=\frac{${under}}{${sum}}\,\mathcal E$$

**La tensión en función del tiempo.** Con la carga del enunciado,

$$V_C(t)=\frac{q(t)}{C}=\mathcal E\left(1-e^{-t/RC}\right)$$

**El instante.** Se iguala a $\frac{${top}}{${sum}}\mathcal E$, y $\mathcal E$ se cancela:

$$1-e^{-t/RC}=\frac{${top}}{${sum}}\quad\Rightarrow\quad e^{-t/RC}=\frac{${under}}{${sum}}$$

Se toma el logaritmo de los dos lados. Como $\ln\frac{${under}}{${sum}}=-${log(sum, under)}$,

$$t=${log(sum, under)}RC$$

**Comprobación.** Son unas $${num(Math.log(sum / under), 2)}\,RC$. Las dos tensiones son iguales en $\ln(2)\,RC\approx0{,}69\,RC$. Aquí el capacitor tiene ${top > under ? "más tensión que el resistor, así que el instante es posterior" : "menos tensión que el resistor, así que el instante es anterior"}.`,
      };
    },
  }),

  // The force of light on a plate that reflects a part of it.
  family({
    question: "2025-1/em8a",
    printed: { percent: 80 },
    others: [{ percent: 60 }, { percent: 40 }, { percent: 90 }],
    write({ percent }) {
      const reflected = percent / 100;
      const decimal = (value: number) => num(value, 2).replace(/0$/, "");
      const force = (value: number) => tex`${decimal(value)}\,\dfrac{E_0^2}{\mu_0c^2}b^2\,\hat z`;
      const option = (value: number) => tex`$\mathbf F_{\mathrm{rad}}=${force(value)}$`;
      return {
        pt: [`${percent}%`],
        answer: option((1 + reflected) / 2),
        mistakes: [
          [
            option(0.5),
            "cuenta solo la luz que llega. La reflejada empuja otra vez al salir hacia atrás.",
          ],
          [option(reflected), "cuenta solo la luz reflejada. La absorbida también empuja."],
          [
            option(1 + reflected),
            tex`olvida el promedio en el tiempo: el de $\cos^2$ es $\frac12$.`,
          ],
          [
            option(1 - reflected / 2),
            "cambia los papeles: cuenta dos veces la luz absorbida y una la reflejada.",
          ],
        ],
        solution: tex`
La luz lleva momento, y la placa recibe el que la luz pierde al llegar. Primero se halla la intensidad, después la presión y al final la fuerza.

**La intensidad.** Es el promedio en el tiempo del vector de Poynting. Las partes reales de los campos son $E_0\cos(\omega t-kz)$ y $\frac{E_0}c\cos(\omega t-kz)$, y el promedio de $\cos^2$ es $\frac12$:

$$I=\frac{1}{\mu_0}\mean{EB}=\frac{E_0^2}{\mu_0c}\,\mean{\cos^2(\omega t-kz)}=\frac{E_0^2}{2\mu_0c}$$

**La presión.** Una onda con energía $U$ lleva momento $U/c$. Por unidad de área y de tiempo llega un momento $I/c$, que es la presión de la luz incidente. La parte reflejada, $${decimal(reflected)}\,I$, sale en sentido contrario, y la placa recibe además ese retroceso:

$$P=\frac Ic+${decimal(reflected)}\,\frac Ic=${decimal(1 + reflected)}\,\frac Ic$$

$$P=${decimal(1 + reflected)}\cdot\frac{E_0^2}{2\mu_0c^2}=${decimal((1 + reflected) / 2)}\,\frac{E_0^2}{\mu_0c^2}$$

**La fuerza.** Es la presión por el área $b^2$. Empuja en el sentido en que viaja la onda, $+\hat z$, porque la fase es $\omega t-kz$:

$$\mathbf F_{\mathrm{rad}}=${force((1 + reflected) / 2)}$$

**Comprobación.** Con absorción total el factor sería $0{,}5$ y con reflexión total sería $1$. Con ${percent}% de reflexión queda entre los dos.`,
      };
    },
  }),

  // When a capacitor that discharges keeps a part of its energy.
  family({
    question: "2023-2/em3a",
    printed: { part: 4, pt: "um quarto", es: "un cuarto" },
    others: [
      { part: 5, pt: "um quinto", es: "un quinto" },
      { part: 6, pt: "um sexto", es: "un sexto" },
      { part: 10, pt: "um décimo", es: "un décimo" },
    ],
    write({ part, pt, es }) {
      const option = (value: string) => `$t'=${value}$`;
      const answer = tex`\dfrac{\ln(${part})}{2}\tau`;
      return {
        pt: [pt],
        es: [es],
        answer: option(answer),
        mistakes: [
          [
            option(tex`\ln(${part})\,\tau`),
            tex`usa $e^{-t/\tau}$ para la energía. Ese es el decaimiento de la carga, y la energía va con su cuadrado.`,
          ],
          [
            option(tex`2\ln(${part})\,\tau`),
            tex`multiplica por 2 en vez de dividir. La energía decae más rápido que la carga, no más lento.`,
          ],
          [
            option(tex`${part}\tau`),
            "olvida el logaritmo. La energía decae como una exponencial, no de forma pareja.",
          ],
          [
            option(tex`\dfrac{\tau}{${part}}`),
            "toma la fracción de energía como si fuera la fracción del tiempo.",
          ],
        ],
        solution: tex`
Primero se halla cómo decae la carga $Q(t)$ y con ella la energía $U(t)$.

**La carga.** Por la ley de mallas de Kirchhoff, el voltaje del capacitor es igual al del resistor, $Q/C=RI$. La corriente es lo que la carga pierde por segundo, $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}=-\frac Q\tau$$

Se separan las variables y se integra desde $t=0$, cuando la carga es $Q_0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac1\tau\int_0^t\dd t''\quad\Rightarrow\quad Q(t)=Q_0\,e^{-t/\tau}$$

**La energía.** Un capacitor con carga $Q$ almacena $U=Q^2/2C$. Al elevar al cuadrado, el exponente se duplica:

$$U(t)=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0\,e^{-2t/\tau}$$

**El instante $t'$.** Se pide $U(t')=U_0/${part}$:

$$e^{-2t'/\tau}=\frac1{${part}}\quad\Rightarrow\quad\frac{2t'}{\tau}=\ln(${part})$$

$$t'=${answer}$$

**Comprobación.** Son unas $${num(Math.log(part) / 2, 2)}\,\tau$. La carga tarda el doble, $${num(Math.log(part), 2)}\,\tau$, en caer a esa misma fracción.`,
      };
    },
  }),

  // When a capacitor that discharges keeps a part of its charge, and of its energy.
  family({
    question: "2020-1/em2",
    printed: { charge: 3, energy: 3 },
    others: [
      { charge: 2, energy: 3 },
      { charge: 4, energy: 5 },
      { charge: 5, energy: 2 },
    ],
    write({ charge, energy }) {
      const plainLog = (part: number) => tex`\ln(${part})\tau`;
      const halfLog = (part: number) => tex`\dfrac{\ln(${part})}{2}\tau`;
      const option = (ofCharge: string, ofEnergy: string) =>
        `$t_Q=${ofCharge}$ e $t_U=${ofEnergy}$`;
      const hint =
        charge === energy
          ? tex`a $1/${charge}$ y toma logaritmos: $\ln(1/${charge})=-\ln${charge}$`
          : tex`a la fracción que queda y toma logaritmos: $\ln(1/n)=-\ln n$`;
      return {
        pt: [`${PT_PARTS[charge]} de sua carga`, `${PT_PARTS[energy]} de sua energia`],
        es: [`${ES_PARTS[charge]} de su carga`, `${ES_PARTS[energy]} de su energía`],
        hints: [hint],
        answer: option(plainLog(charge), halfLog(energy)),
        mistakes: [
          [
            option(plainLog(charge), plainLog(energy)),
            "hace decaer la energía como la carga. La energía va con el cuadrado, y el exponente se duplica.",
          ],
          [
            option(halfLog(charge), plainLog(energy)),
            "pone el 2 en la carga. La que va con el cuadrado es la energía.",
          ],
          [
            option(tex`${charge}\tau`, halfLog(energy)),
            "olvida el logaritmo en la carga. La carga decae como una exponencial, no de forma pareja.",
          ],
          [
            option(plainLog(charge), tex`2\ln(${energy})\tau`),
            "multiplica por 2 en vez de dividir. La energía decae más rápido que la carga, no más lento.",
          ],
        ],
        solution: tex`
**La carga.** La ley de mallas dice que el voltaje del capacitor es igual al de la resistencia: $Q/C=RI$. La corriente sale de la carga que pierde el capacitor, $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}=-\frac Q\tau\quad\Rightarrow\quad Q(t)=Q_0e^{-t/\tau}$$

**El instante $t_Q$.** Se pide $Q(t_Q)=Q_0/${charge}$:

$$e^{-t_Q/\tau}=\frac1{${charge}}\quad\Rightarrow\quad t_Q=\ln(${charge})\,\tau$$

**La energía.** Es $U=Q^2/(2C)$. Al elevar la carga al cuadrado, el exponente se duplica:

$$U(t)=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0e^{-2t/\tau}$$

**El instante $t_U$.** Se pide $U(t_U)=U_0/${energy}$:

$$e^{-2t_U/\tau}=\frac1{${energy}}\quad\Rightarrow\quad\frac{2t_U}{\tau}=\ln(${energy})\quad\Rightarrow\quad t_U=${halfLog(energy)}$$

**Comprobación.** En $t_U$ la carga es $Q_0/\sqrt{${energy}}$, y su cuadrado es $Q_0^2/${energy}$, como se pedía.`,
      };
    },
  }),

  // The current in a ring that turns in a magnetic field.
  family({
    question: "2020-1/em8",
    printed: { diameter: 10, turns: 5, field: 2, resistance: 4.9 },
    others: [
      { diameter: 20, turns: 10, field: 1, resistance: 4.9 },
      { diameter: 20, turns: 5, field: 3, resistance: 9.9 },
      { diameter: 10, turns: 20, field: 5, resistance: 9.9 },
    ],
    write({ diameter, turns, field, resistance }) {
      const metres = diameter / 100;
      const area = (Math.PI * metres ** 2) / 4;
      const angular = 2 * Math.PI * turns;
      const voltage = field * 1e-3 * area * angular;
      const current = voltage / (resistance * 1e-3);
      const hertz = (value: number) => tex`${twoFigures(value)}\ \mathrm{Hz}`;
      const amount = (amperes: number) => (amperes < 1 ? power(amperes) : twoFigures(amperes));
      const option = (amperes: number, frequency: number) =>
        tex`$${amount(amperes)}\ \mathrm A$ e $${hertz(frequency)}$`;
      return {
        pt: [
          tex`$D=${diameter}\ \mathrm{cm}$`,
          `$${hertz(turns)}$`,
          tex`$B=${num(field, 1)}\times10^{-3}\ \mathrm T$`,
          tex`$${num(resistance, 1)}\ \mathrm{m\Omega}$`,
        ],
        answer: option(current, turns),
        mistakes: [
          [
            option(current, 2 * turns),
            "cuenta dos ciclos por vuelta. En media vuelta la corriente se invierte, así que el ciclo completo dura una vuelta.",
          ],
          [
            option(current, turns / 2),
            "divide la frecuencia entre 2. El flujo vuelve a su valor inicial después de una sola vuelta.",
          ],
          [option(4 * current, turns), "usa el diámetro como si fuera el radio."],
          [
            option(current / (2 * Math.PI), turns),
            tex`usa $f$ en vez de $\omega=2\pi f$ para la amplitud.`,
          ],
        ],
        solution: tex`
**El flujo.** El campo es constante, pero el anillo gira alrededor de un diámetro perpendicular al campo. El ángulo entre el campo y la normal al anillo es $\omega t$:

$$\Phi=BA\cos(\omega t),\qquad A=\frac{\pi D^2}{4}$$

**La corriente.** La ley de Faraday da la fem, y la ley de Ohm la corriente:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=BA\omega\sen(\omega t)\quad\Rightarrow\quad i=\frac{BA\omega}{R}\sen(\omega t)$$

**La frecuencia.** La corriente lleva $\sen(\omega t)$, con la misma $\omega$ del giro. Su frecuencia es la del anillo: $${hertz(turns)}$.

**La amplitud de la fem.** En el examen no hay calculadora. Conviene juntar las $\pi$ antes de poner números, con $\omega=2\pi f$ y $\pi^2\approx9{,}9$:

$$BA\omega=B\cdot\frac{\pi D^2}{4}\cdot2\pi f=\frac{\pi^2}{2}BD^2f$$

$$\mathcal E_0\approx4{,}9\,(${num(field, 1)}\times10^{-3})(${num(metres, 2)})^2(${twoFigures(turns)})\ \mathrm V\approx${power(voltage)}\ \mathrm V$$

**La amplitud de la corriente.** Se divide entre la resistencia, $${num(resistance, 1)}\ \mathrm{m\Omega}=${num(resistance, 1)}\times10^{-3}\ \mathrm\Omega$:

$$i_0=\frac{${power(voltage)}\ \mathrm V}{${num(resistance, 1)}\times10^{-3}\ \mathrm\Omega}\approx${power(current)}\ \mathrm A$$`,
      };
    },
  }),

  // The potential between two spherical shells of radii a and times a.
  family({
    question: "2025-2/em4a",
    printed: { times: 2 },
    others: [{ times: 3 }, { times: 4 }, { times: 5 }],
    write({ times: outer }) {
      const share = outer - 1;
      const factor = share === 1 ? "" : tex`\dfrac1{${share}}`;
      const option = (value: string) => `$V(r)=${value}V_0$`;
      const answer = tex`${factor}\left(\dfrac{${outer}a}{r}-1\right)`;
      return {
        pt: [`$b=${outer}a$`],
        answer: option(answer),
        mistakes: [
          [
            option(tex`${factor}\left(${outer}-\dfrac ra\right)`),
            tex`une los dos valores con una recta. Eso vale entre placas planas, no entre esferas.`,
          ],
          [
            option(tex`\left(\dfrac{${outer}a}{r}-1\right)`),
            tex`se anula en $r=b$, pero en $r=a$ da $${share}V_0$ y no $V_0$.`,
          ],
          [
            option(tex`\dfrac ar`),
            tex`da $V_0$ en $r=a$, pero no se anula en $r=b$. Es el potencial de una esfera sola.`,
          ],
          [
            option(tex`${factor}\left(\dfrac{${outer}r}{a}-1\right)`),
            tex`crece con $r$. El potencial tiene que bajar de $V_0$ a $0$.`,
          ],
        ],
        solution: tex`
Entre las cáscaras no hay carga, así que el potencial cumple la ecuación de Laplace, $\nabla^2V=0$. Los dos valores en los bordes fijan las constantes.

**La forma del potencial.** Por la simetría esférica, $V$ depende solo de $r$:

$$\frac1{r^2}\,\frac{\dd}{\dd r}\left(r^2\frac{\dd V}{\dd r}\right)=0$$

Lo que está dentro de la derivada es entonces una constante, que llamamos $-\alpha$:

$$\frac{\dd V}{\dd r}=-\frac{\alpha}{r^2}\quad\Rightarrow\quad V(r)=\frac{\alpha}{r}+\beta$$

**La cáscara externa.** La condición $V(${outer}a)=0$ da

$$\frac{\alpha}{${outer}a}+\beta=0\quad\Rightarrow\quad\beta=-\frac{\alpha}{${outer}a}$$

**La cáscara interna.** Con $V(a)=V_0$:

$$\frac{\alpha}{a}-\frac{\alpha}{${outer}a}=\frac{${share}\,\alpha}{${outer}a}=V_0\quad\Rightarrow\quad\alpha=\frac{${outer}}{${share}}\,aV_0$$

Entonces $\beta=-\dfrac{V_0}{${share}}$, y el potencial es

$$V(r)=${answer}V_0$$

**Comprobación.** En $r=a$ el paréntesis vale $${outer}-1=${share}$, y $V=V_0$. En $r=${outer}a$ vale $1-1=0$.`,
      };
    },
  }),
];
