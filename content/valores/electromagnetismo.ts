import { family, num, plain, power, times, twoFigures } from "../../build/values.ts";

const tex = String.raw;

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
];
