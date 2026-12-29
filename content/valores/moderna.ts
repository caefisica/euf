import { family, num, plain, power, ratio, twoFigures } from "../../build/values.ts";

const tex = String.raw;

const PT_ORBITS = ["", "primeira", "segunda", "terceira", "quarta"];
const ES_ORBITS = ["", "primera", "segunda", "tercera", "cuarta"];

export const moderna = [
  // The speed of a ship from the distance seen by the Sun and its own time.
  family({
    question: "2021-1/fm6a",
    printed: { D: 4, T: 3, decimals: 1 },
    others: [
      { D: 3, T: 4, decimals: 2 },
      { D: 12, T: 5, decimals: 2 },
      { D: 8, T: 15, decimals: 2 },
    ],
    write({ D, T, decimals }) {
      const total = Math.hypot(D, T);
      const beta = D / total;
      const option = (value: number) => `$${num(value, decimals)}$`;
      return {
        pt: [
          decimals === 1 ? "um algarismo significativo" : "dois algarismos significativos",
          `${D} anos-luz`,
          `${T} anos terrestres`,
        ],
        es: [
          decimals === 1 ? "una cifra significativa" : "dos cifras significativas",
          `${D} años luz`,
          `${T} años terrestres`,
        ],
        answer: option(beta),
        mistakes: [
          [option(beta ** 2), tex`es $\beta^2$. Falta sacar la raíz.`],
          [
            option(T / total),
            tex`es $1/\gamma=\sqrt{1-\beta^2}$, el factor por el que va lento el reloj de la nave.`,
          ],
          [
            option(D / T),
            tex`es $D/(c\,\Delta t)$. Mezcla una distancia medida desde el Sol con un tiempo medido en la nave.`,
          ],
          [
            option(D / (D + T)),
            tex`suma $D$ y $c\,\Delta t$ sin elevarlos al cuadrado antes ni sacar la raíz después.`,
          ],
        ],
        solution: tex`
**Los dos tiempos.** El tiempo propio $\Delta t$ lo mide un reloj de la nave, que está presente en la salida y en la llegada. Visto desde el Sol, ese reloj va lento, y el viaje dura más:

$$\Delta t_{\text{Sol}}=\gamma\,\Delta t,\qquad\gamma=\frac1{\sqrt{1-\beta^2}},\qquad\beta=\frac vc$$

**La distancia.** $D$ también está medida desde el Sol. En ese referencial, distancia y tiempo cumplen $D=v\,\Delta t_{\text{Sol}}$:

$$D=v\gamma\,\Delta t\quad\Rightarrow\quad\frac\beta{\sqrt{1-\beta^2}}=\frac D{c\,\Delta t}$$

Un año luz es $c$ por un año, así que el lado derecho es un número:

$$\frac\beta{\sqrt{1-\beta^2}}=\frac{${D}}{${T}}$$

**Despejar $\beta$.** Se eleva al cuadrado y se multiplica en cruz:

$$${T}^2\beta^2=${D}^2(1-\beta^2)\quad\Rightarrow\quad\beta^2=\frac{${D}^2}{${T}^2+${D}^2}=\frac{${D * D}}{${total * total}}$$

$$\beta=\frac{${D}}{${total}}\approx${num(beta, decimals)}$$

**Comprobación.** Con ese valor, $\gamma=\frac{${total}}{${T}}$. Desde el Sol el viaje dura $\gamma\,\Delta t=${total}$ años. En ese tiempo la nave recorre $\frac{${D}}{${total}}\times${total}=${D}$ años luz, como dice el enunciado.`,
      };
    },
  }),

  // The level a hydrogen atom falls from, given the photon.
  family({
    question: "2024-2/fm8a",
    printed: { n: 2 },
    others: [{ n: 3 }, { n: 4 }, { n: 5 }],
    write({ n }) {
      const energyFrom = (level: number) => 13.6 * (1 - 1 / level ** 2);
      // hc = 1240 eV nm gives 121,57 for n = 2, and the exam prints 121,6.
      const wavelengthFrom = (level: number) => 1240 / energyFrom(level);
      const wavelength = num(wavelengthFrom(n), 1);
      const energy = num(energyFrom(n), 2);
      const rest = num(13.6 / n ** 2, 2);
      const phrase = tex`$${wavelength}\ \mathrm{nm}$`;
      return {
        pt: [phrase],
        answer: String(n),
        mistakes: [1, 2, 3, 4, 5]
          .filter((level) => level !== n)
          .map((level) => [
            String(level),
            level === 1
              ? "es el estado fundamental. Desde ahí el átomo no puede emitir, porque no hay un nivel más bajo."
              : tex`al caer desde $n=${level}$ hasta $n=1$, el fotón tendría $${num(wavelengthFrom(level), 1)}\un{nm}$.`,
          ]),
        solution: tex`
**Energía del fotón.** Con $hc\approx1240\un{eV\,nm}$,

$$E_\gamma=\frac{hc}{\lambda}=\frac{1240\un{eV\,nm}}{${wavelength}\un{nm}}\approx${energy}\un{eV}$$

**En qué nivel terminó.** Una transición que termina en $n=2$ libera como mucho $\frac{13{,}6}{2^2}=3{,}4\un{eV}$, porque el electrón parte de una energía negativa. Si termina en un nivel más alto, libera todavía menos. El fotón tiene $${energy}\un{eV}$, así que el electrón terminó en $n=1$, donde $E_1=-13{,}6\un{eV}$.

**De qué nivel partió.** La energía del fotón es la que pierde el átomo:

$$E_\gamma=E_n-E_1\quad\Rightarrow\quad E_n=E_1+E_\gamma=-13{,}6\un{eV}+${energy}\un{eV}=-${rest}\un{eV}$$

Se iguala a la fórmula de los niveles y se despeja $n$:

$$-\frac{13{,}6\un{eV}}{n^2}=-${rest}\un{eV}\quad\Rightarrow\quad n^2=\frac{13{,}6}{${rest}}\approx${n * n}\quad\Rightarrow\quad n=${n}$$`,
      };
    },
  }),

  // The energy a photon gives to an electron at rest.
  family({
    question: "2024-2/fm6a",
    printed: { before: 3, angle: 60 },
    others: [
      { before: 2, angle: 60 },
      { before: 6, angle: 120 },
      { before: 4, angle: 60 },
      { before: 2, angle: 120 },
    ],
    write({ before, angle }) {
      const cosine = angle === 60 ? 0.5 : -0.5;
      const shift = 2 * (1 - cosine);
      const after = before + shift;
      const wrongAfter = before + 2 * (1 + cosine);
      const energy = (wavelength: number) => 1240 / wavelength;
      const kept = (value: number) => num(Number(value.toPrecision(2)));
      const option = (value: number) => tex`$${kept(value)}\ \mathrm{keV}$`;
      const given = energy(before) - energy(after);
      return {
        pt: [tex`$${before}\ \mathrm{pm}$`, tex`$${angle}^\circ$`],
        answer: option(given),
        mistakes: [
          [option(energy(before)), "es la energía del fotón que llega, no la que pierde."],
          [option(energy(after)), "es la energía que conserva el fotón dispersado."],
          [
            option(energy(shift)),
            tex`calcula $hc/\Delta\lambda$. La energía perdida es una resta de dos energías, no la de un fotón de longitud $\Delta\lambda$.`,
          ],
          [
            option(energy(before) - energy(wrongAfter)),
            tex`usa $1+\cos\theta$ en vez de $1-\cos\theta$. Con ese signo, un fotón que no se desvía perdería energía.`,
          ],
        ],
        solution: tex`
**La nueva longitud de onda.** En la dispersión de Compton por un electrón en reposo,

$$\Delta\lambda=\frac h{mc}(1-\cos\theta)$$

Con $\cos${angle}^\circ=${num(cosine, 1)}$ y el dato $h/mc=2\un{pm}$,

$$\Delta\lambda=2\un{pm}\times(1${cosine > 0 ? "-" : "+"}0{,}5)=${shift}\un{pm}$$

$$\lambda'=\lambda+\Delta\lambda=${before}\un{pm}+${shift}\un{pm}=${after}\un{pm}$$

**Las dos energías.** La energía de un fotón es $E=hc/\lambda$, con $hc\approx1240\un{keV\,pm}$:

$$E=\frac{1240}{${before}}\un{keV}\approx${num(energy(before))}\un{keV},\qquad E'=\frac{1240}{${after}}\un{keV}\approx${num(energy(after))}\un{keV}$$

**Lo que recibe el electrón.** La energía se conserva y el electrón estaba en reposo, así que su energía cinética es lo que perdió el fotón:

$$K=E-E'\approx${num(energy(before))}\un{keV}-${num(energy(after))}\un{keV}\approx${kept(given)}\un{keV}$$

**Comprobación.** La longitud de onda creció, y por eso el fotón perdió energía. $K$ es menor que $E$, como debe ser.`,
      };
    },
  }),

  // The speeds of two Bohr orbits.
  family({
    question: "2025-1/fm7a",
    printed: { a: 1, b: 2 },
    others: [
      { a: 1, b: 3 },
      { a: 2, b: 3 },
      { a: 1, b: 4 },
    ],
    write({ a, b }) {
      const speeds = `$v_${a}/v_${b}$`;
      const root = a === 1 ? tex`$\sqrt${b}$` : tex`$\sqrt{${b}/${a}}$`;
      return {
        pt: [
          `${PT_ORBITS[a]} órbita de Bohr, $v_${a}$`,
          `${PT_ORBITS[b]} órbita de Bohr, $v_${b}$`,
          speeds,
        ],
        es: [
          `${ES_ORBITS[a]} órbita de Bohr, $v_${a}$`,
          `${ES_ORBITS[b]} órbita de Bohr, $v_${b}$`,
          speeds,
        ],
        answer: `$${ratio(b, a)}$`,
        mistakes: [
          [
            `$${ratio(b * b, a * a)}$`,
            tex`es la razón de los radios $r_${b}/r_${a}$, que crecen como $n^2$. También es la de las energías.`,
          ],
          [
            root,
            tex`supone $v\propto1/\sqrt n$. Sale de usar $v\propto1/\sqrt r$ con $r\propto n$, pero $r\propto n^2$.`,
          ],
          ["$1$", "supone que la velocidad es la misma en todas las órbitas."],
          [
            `$${ratio(a, b)}$`,
            "es la razón al revés. El electrón va más rápido en la órbita interior.",
          ],
        ],
        solution: tex`
**Las dos ideas de Bohr.** La fuerza eléctrica del protón mantiene al electrón en una órbita circular, y el momento angular solo toma los valores $n\hbar$. Se escribe $k$ por $\frac1{4\pi\varepsilon_0}$:

$$\frac{mv^2}r=\frac{ke^2}{r^2},\qquad mvr=n\hbar$$

**Eliminar el radio.** Se multiplica la primera ecuación por $r^2$:

$$mv^2r=ke^2$$

El lado izquierdo es $v$ por $mvr$, y $mvr=n\hbar$:

$$v\,(n\hbar)=ke^2\quad\Rightarrow\quad v_n=\frac{ke^2}{n\hbar}$$

La velocidad es inversamente proporcional a $n$.

**La razón.** Todo lo que no depende de $n$ se cancela:

$$\frac{v_${a}}{v_${b}}=\frac{ke^2/(${a}\hbar)}{ke^2/(${b}\hbar)}=\frac{${b}}{${a}}$$

**Comprobación.** La órbita $n=${a}$ está más cerca del protón que la $n=${b}$. Ahí la fuerza es mayor y el electrón va más rápido, así que la razón debe ser mayor que 1.`,
      };
    },
  }),

  // The temperatures of two stars from the colour of their light.
  family({
    question: "2025-2/fm7a",
    printed: { X: 600, Y: 300 },
    others: [
      { X: 800, Y: 200 },
      { X: 300, Y: 900 },
      { X: 400, Y: 600 },
    ],
    write({ X, Y }) {
      const hotter = X < Y ? "X" : "Y";
      return {
        pt: [tex`$\lambda_X=${X}\un{nm}$`, tex`$\lambda_Y=${Y}\un{nm}$`],
        answer: `$${ratio(Y, X)}$`,
        mistakes: [
          [
            `$${ratio(Y * Y, X * X)}$`,
            tex`eleva al cuadrado la razón. En la ley de Wien, $\lambda_{\text{máx}}$ y $T$ aparecen a la primera potencia.`,
          ],
          [
            `$${ratio(X, Y)}$`,
            tex`es $\lambda_X/\lambda_Y$. La temperatura va al revés que la longitud de onda.`,
          ],
          [`$${ratio(X * X, Y * Y)}$`, "invierte la razón y además la eleva al cuadrado."],
          [
            "$1$",
            "supone que las dos estrellas tienen la misma temperatura. Entonces sus máximos coincidirían.",
          ],
        ],
        solution: tex`
**La ley de Wien.** En un cuerpo negro, la longitud de onda en la que más se emite cumple

$$\lambda_{\text{máx}}\,T=b$$

La constante $b$ es la misma para todos los cuerpos negros, de cualquier tamaño y a cualquier distancia.

**Las dos estrellas.** Se escribe la ley para cada una y se igualan los dos lados izquierdos:

$$\lambda_XT_X=\lambda_YT_Y$$

Se divide entre $\lambda_XT_Y$:

$$\frac{T_X}{T_Y}=\frac{\lambda_Y}{\lambda_X}=\frac{${Y}\un{nm}}{${X}\un{nm}}=${ratio(Y, X)}$$

**Comprobación.** La estrella ${hotter} tiene el máximo en la longitud de onda más corta, así que es la más caliente. La razón ${X < Y ? "es mayor" : "es menor"} que 1, como debe ser.`,
      };
    },
  }),

  // The direction of a photon seen from another frame.
  family({
    question: "2026-1/fm7a",
    printed: { beta: "0{,}6", inverse: "0{,}8" },
    others: [
      { beta: "0{,}8", inverse: "0{,}6" },
      { beta: "0{,}28", inverse: "0{,}96" },
      { beta: "0{,}96", inverse: "0{,}28" },
    ],
    write({ beta, inverse }) {
      return {
        pt: [`$v=${beta}c$`],
        answer: `$${beta}$`,
        mistakes: [
          [
            "$0$",
            tex`supone que el fotón también va por el eje $y$ en $S$. Se olvida de que $S'$ lo arrastra hacia $x$.`,
          ],
          [
            `$${inverse}$`,
            tex`es $\operatorname{sen}\theta=u_y/c$. La pregunta pide el coseno, que mide la parte a lo largo de $x$.`,
          ],
          [
            "$1$",
            tex`sería un fotón que va a lo largo de $x$. Entonces $u_y$ sería cero, y no lo es.`,
          ],
          [
            tex`$${beta}/\sqrt{1+${beta}^2}$`,
            tex`suma las velocidades como Galileo, con $u_y=c$. El fotón iría más rápido que $c$.`,
          ],
        ],
        solution: tex`
**Qué se pide.** En $S$ el fotón también viaja con rapidez $c$. El coseno del ángulo con el eje $x$ es la parte de la velocidad que va por $x$:

$$\cos\theta=\frac{u_x}c$$

**El fotón en $S'$.** Va en la dirección $y'$, así que

$$u_x'=0,\qquad u_y'=c$$

**Pasar a $S$.** $S'$ se mueve con velocidad $v$ en la dirección $x$. La suma relativista de velocidades da

$$u_x=\frac{u_x'+v}{1+u_x'v/c^2}=\frac{0+v}{1+0}=v$$

Entonces

$$\cos\theta=\frac vc=${beta}$$

**Comprobación.** La otra componente es $u_y=\frac{u_y'}{\gamma(1+u_x'v/c^2)}=c\sqrt{1-v^2/c^2}=${inverse}\,c$. La rapidez total es

$$\sqrt{u_x^2+u_y^2}=c\sqrt{${beta}^2+${inverse}^2}=c$$

Es la rapidez de la luz, como debe ser en todo sistema inercial.`,
      };
    },
  }),

  // The energy of neutrons from their first diffraction maximum.
  family({
    question: "2021-1/fm2a",
    printed: { d: 0.4, angle: 60, cosine: 0.5, sine: 0.87 },
    others: [
      { d: 0.3, angle: 60, cosine: 0.5, sine: 0.87 },
      { d: 0.35, angle: 37, cosine: 0.8, sine: 0.6 },
      { d: 0.2, angle: 60, cosine: 0.5, sine: 0.87 },
    ],
    write({ d, angle, cosine, sine }) {
      const milli = (wavelength: number) => (1240 ** 2 / (2 * 940e6 * wavelength ** 2)) * 1000;
      const option = (wavelength: number) => tex`$${twoFigures(milli(wavelength))}\ \mathrm{meV}$`;
      const wavelength = d * (1 + cosine);
      return {
        pt: [tex`$${angle}^\circ$`, tex`$d=${num(d, 2)}\ \mathrm{nm}$`],
        answer: option(wavelength),
        mistakes: [
          [option(d), tex`toma $\lambda=d$. Olvida el tramo de subida, que mide $d\cos\theta$.`],
          [
            option(d * sine),
            tex`usa $\lambda=d\operatorname{sen}\theta$, la fórmula de una rejilla. Ahí los centros están uno al lado del otro, no uno detrás del otro.`,
          ],
          [
            option(2 * d * sine),
            tex`usa $\lambda=2d\operatorname{sen}\theta$, la ley de Bragg, con un ángulo que aquí se mide desde la normal.`,
          ],
          [
            tex`$${twoFigures(milli(wavelength))}\ \mathrm{eV}$`,
            tex`tiene el número correcto y la unidad equivocada. La cuenta da milésimas de $\mathrm{eV}$.`,
          ],
        ],
        solution: tex`
**La diferencia de camino.** El rayo que llega al segundo plano baja una distancia $d$ más que el otro. Al salir con un ángulo $\theta$ respecto de la normal, camina además la proyección de $d$ sobre su dirección, que mide $d\cos\theta$:

$$\Delta=d+d\cos\theta=d(1+\cos\theta)$$

**Primer orden.** El primer máximo aparece cuando esa diferencia es una longitud de onda. Con $\cos${angle}^\circ\approx${num(cosine, 1)}$,

$$\lambda=d(1+\cos\theta)=${num(d, 2)}\un{nm}\times${num(1 + cosine, 1)}=${num(wavelength, 2)}\un{nm}$$

**De la longitud de onda a la energía.** De Broglie da $p=h/\lambda$. Los neutrones son lentos, así que $K=p^2/2m$:

$$K=\frac{h^2}{2m\lambda^2}$$

Se multiplica arriba y abajo por $c^2$ para usar los datos en electronvoltios:

$$K=\frac{(hc)^2}{2(mc^2)\lambda^2}$$

Con $hc\approx1240\un{eV\,nm}$ y $mc^2=940\un{MeV}=9{,}4\times10^8\un{eV}$,

$$K=\frac{(1240)^2}{2(9{,}4\times10^8)(${num(wavelength, 2)})^2}\un{eV}\approx${power(milli(wavelength) / 1000)}\un{eV}$$

$$K\approx${twoFigures(milli(wavelength))}\un{meV}$$

**Comprobación.** $K$ es muchísimo menor que $mc^2$. Por eso valió la fórmula no relativista $K=p^2/2m$.`,
      };
    },
  }),

  // The energy of a phonon from a Raman shift.
  family({
    question: "2023-2/fm1a",
    printed: { shift: 300 },
    others: [{ shift: 520 }, { shift: 1580 }, { shift: 160 }],
    write({ shift }) {
      const energy = shift * 0.124;
      const milli = (value: number) => `${plain(twoFigures(value))} meV`;
      return {
        pt: [tex`=${shift}\ \mathrm{cm^{-1}}$`],
        answer: milli(energy),
        mistakes: [
          [
            `${plain(twoFigures(energy))} eV`,
            "tiene el número correcto y la unidad equivocada. La cuenta da milésimas de eV.",
          ],
          [
            milli(energy / (2 * Math.PI)),
            tex`usa $\hbar c$ en vez de $hc$. Es $2\pi$ veces menor.`,
          ],
          [
            milli(energy * 2 * Math.PI),
            tex`usa el número de onda $k=2\pi/\lambda$ junto con $hc$. Con $k$ va $\hbar c$.`,
          ],
          [milli(energy * 10), tex`toma $1\un{nm}=10^{-6}\un{cm}$. Son $10^{-7}\un{cm}$.`],
        ],
        solution: tex`
**Qué energía se lleva el fonón.** La energía se conserva: lo que pierde el fotón al dispersarse es lo que gana la vibración. Con $E=hc/\lambda$ para cada fotón,

$$\Delta E=\frac{hc}{\lambda_1}-\frac{hc}{\lambda_2}=hc\,\Delta\left(\frac1\lambda\right)$$

**Unidades.** El dato está en $\mathrm{cm^{-1}}$, así que $hc$ debe llevar centímetros. Como $1\un{nm}=10^{-7}\un{cm}$,

$$hc\approx1240\un{eV\,nm}=1240\times10^{-7}\un{eV\,cm}=1{,}24\times10^{-4}\un{eV\,cm}$$

**Cálculo.**

$$\Delta E=(1{,}24\times10^{-4}\un{eV\,cm})(${shift}\un{cm^{-1}})\approx${power(energy / 1000)}\un{eV}$$

Un milielectronvoltio es $10^{-3}\un{eV}$:

$$\Delta E\approx${twoFigures(energy)}\un{meV}$$

**Comprobación.** Un fotón visible tiene entre 2 y 3 eV. El fonón se lleva una parte pequeña, y por eso la luz dispersada casi no cambia de color.`,
      };
    },
  }),

  // The wavelength of the photons that a radioactive sample emits.
  family({
    question: "2023-2/fm7b",
    printed: { start: 2, years: 2, photons: 6, watts: 2 },
    others: [
      { start: 4, years: 4, photons: 2, watts: 0.5 },
      { start: 3, years: 1, photons: 4, watts: 8 },
      { start: 1, years: 5, photons: 3, watts: 0.1 },
    ],
    write({ start, years, photons, watts }) {
      const seconds = years * 3.15e7;
      const left = start * 1e20 * Math.exp(-1);
      const activity = left / seconds;
      const joules = watts / activity / photons;
      const picometres = (1.99e-25 / joules) * 1e12;
      const option = (value: number) => `${plain(twoFigures(value))} pm`;
      const time = plain(num(years, 1));
      return {
        pt: [
          tex`$${num(start, 1)}\times10^{20}$`,
          `vida média igual a ${time} anos`,
          `${photons} fótons`,
          `Após ${time} anos`,
          `igual a ${plain(num(watts, 1))} W`,
        ],
        es: [
          tex`$${num(start, 1)}\times10^{20}$`,
          `vida media igual a ${time} años`,
          `${photons} fotones`,
          `pasaron ${time} años`,
          `es ${plain(num(watts, 1))} W`,
        ],
        hints: [`los ${photons} fotones`, tex`\cdot${photons}\,`],
        answer: option(picometres),
        mistakes: [
          [
            option(picometres * Math.E),
            "usa todas las partículas del inicio. Después de una vida media solo queda una parte.",
          ],
          [
            option(picometres / photons),
            `supone un solo fotón en cada decaimiento, y son ${photons}.`,
          ],
          [
            option(picometres * (Math.E - 1)),
            tex`usa las partículas que ya decayeron, $N_0(1-e^{-1})$, en vez de las que quedan.`,
          ],
          [
            option((picometres * Math.E) / 2),
            tex`confunde vida media con semivida. Después de una vida media queda $e^{-1}\approx0{,}37$ de las partículas, no la mitad.`,
          ],
        ],
        solution: tex`
**Partículas que quedan.** La vida media $\tau$ es el tiempo que vive en promedio una partícula. El número de partículas cae como $N=N_0e^{-t/\tau}$. Aquí $t=\tau$:

$$N=N_0e^{-1}=(${num(start, 1)}\times10^{20})(0{,}368)\approx${power(left, 2)}$$

**Decaimientos por segundo.** La actividad es $A=-\frac{\dd N}{\dd t}=\frac N\tau$. Un año tiene unos $3{,}15\times10^7\un{s}$, así que $\tau\approx${power(seconds, 2)}\un{s}$:

$$A=\frac{${power(left, 2)}}{${power(seconds, 2)}\un{s}}\approx${power(activity, 2)}\un{s^{-1}}$$

**Energía de un fotón.** Cada decaimiento emite ${photons} fotones de energía $E=hc/\lambda$, y la potencia es la energía emitida en cada segundo:

$$P=A\cdot${photons}\,E\quad\Rightarrow\quad E=\frac P{${photons}A}=\frac{${num(watts, 1)}\un{W}}{${photons}\,(${power(activity, 2)}\un{s^{-1}})}\approx${power(joules, 2)}\un{J}$$

**Longitud de onda.** Con $hc\approx1{,}99\times10^{-25}\un{J\,m}$,

$$\lambda=\frac{hc}E=\frac{1{,}99\times10^{-25}\un{J\,m}}{${power(joules, 2)}\un{J}}\approx${power(picometres * 1e-12)}\un{m}$$

$$\lambda\approx${twoFigures(picometres)}\un{pm}$$

**Comprobación.** Una longitud de onda de picómetros es de rayos gamma, los que emiten los núcleos.`,
      };
    },
  }),

  // Electrons that fill a square well.
  family({
    question: "2022-1/fm4a",
    printed: { electrons: 5 },
    others: [{ electrons: 6 }, { electrons: 7 }, { electrons: 8 }],
    write({ electrons }) {
      const filled = [2, 2, 5, 5, 5, 5, 8, 8].slice(0, electrons);
      const last = filled.at(-1)!;
      const next = last === 5 ? 8 : 10;
      const ground = filled.reduce((sum, level) => sum + level, 0);
      const excited = ground - last + next;
      const counts = [2, 5, 8]
        .map((level) => ({ level, count: filled.filter((one) => one === level).length }))
        .filter(({ count }) => count);

      // One electron in each state: 2, 5, 5, 8, 10, 10, 13, 13, 17.
      const spinless = [2, 5, 5, 8, 10, 10, 13, 13].slice(0, electrons);
      const spinlessJump = { 5: 3, 6: 3, 7: 3, 8: 4 }[electrons]!;
      const spinlessTotal = spinless.reduce((sum, level) => sum + level, spinlessJump);

      return {
        pt: [`$${electrons}$ elétrons`],
        es: [`$${electrons}$ electrones`],
        answer: `$${excited}$`,
        mistakes: [
          [`$${ground}$`, "es la energía del estado fundamental, no la del primer excitado."],
          [
            `$${2 * (electrons - 1) + 5}$`,
            "pone a casi todos los electrones en el nivel más bajo. El principio de Pauli solo deja dos ahí.",
          ],
          [
            `$${spinlessTotal}$`,
            "pone un solo electrón en cada estado del espacio. Caben dos, uno con cada espín.",
          ],
          [
            `$${next}$`,
            "es la energía de un solo electrón, el que sube. Falta sumar la de los demás.",
          ],
        ],
        solution: tex`
**Los niveles de un electrón.** En un pozo cuadrado de lado $L$ la energía es la suma de las de dos pozos de una dimensión. En unidades de $h^2/8mL^2$,

$$E=n_x^2+n_y^2,\qquad n_x,n_y=1,2,3,\ldots$$

**Cuántos caben en cada nivel.** En cada par $(n_x,n_y)$ caben dos electrones, uno con cada espín:

| Energía | Estados $(n_x,n_y)$ | Electrones que caben |
| --- | --- | --- |
| 2 | (1,1) | 2 |
| 5 | (1,2) y (2,1) | 4 |
| 8 | (2,2) | 2 |
| 10 | (1,3) y (3,1) | 4 |

**El estado fundamental.** Se llenan los niveles desde abajo con los ${electrons} electrones:

$$E_0=${counts.map(({ level, count }) => tex`${count}\times${level}`).join("+")}=${ground}$$

**El primer excitado.** Se busca el cambio de un solo electrón que cuesta menos energía. El nivel ${last} es el más alto con electrones. ${
          electrons === 6 || electrons === 8
            ? `Está lleno, así que un electrón de ahí debe subir al nivel ${next}`
            : electrons === 7
              ? "Pasar un electrón del nivel 5 al 8 cuesta 3. Subir el del nivel 8 al 10 cuesta menos"
              : `Subir uno de sus electrones al nivel ${next} cuesta lo mismo que pasar uno del nivel 2 al 5`
        }. El costo es

$$\Delta E=${next}-${last}=${next - last}$$

$$E_1=E_0+\Delta E=${ground}+${next - last}=${excited}$$`,
      };
    },
  }),

  // An electron that stops in two photons.
  family({
    question: "2021-1/fm4a",
    printed: { kinetic: 41.3, second: 0.12 },
    others: [
      { kinetic: 31, second: 0.2 },
      { kinetic: 62, second: 0.1 },
      { kinetic: 16.4, second: 0.31 },
    ],
    write({ kinetic, second }) {
      const hc = 1.24;
      const secondEnergy = hc / second;
      const firstEnergy = kinetic - secondEnergy;
      const length = (value: number) => tex`${num(value, 3)}\ \mathrm{nm}`;
      const energy = (value: number) => num(value, 1);
      const option = (value: number) => `$${length(value)}$`;
      return {
        pt: [tex`$${energy(kinetic)}\ \mathrm{keV}$`, option(second)],
        answer: option(hc / firstEnergy),
        mistakes: [
          [
            option(hc / kinetic),
            "le da al primer fotón toda la energía inicial. El segundo se lleva una parte.",
          ],
          [option(second), "es la longitud de onda del segundo fotón."],
          [
            option(hc / (kinetic + secondEnergy)),
            "suma la energía del segundo fotón a la inicial en vez de restarla.",
          ],
          [
            option(second - hc / kinetic),
            "resta longitudes de onda. Lo que se conserva es la energía, que es inversa a la longitud de onda.",
          ],
        ],
        solution: tex`
**La conservación de la energía.** El electrón queda en reposo y no hay otras pérdidas. Toda su energía cinética se va en los dos fotones:

$$K=E_1+E_2$$

**El segundo fotón.** Su energía es $\frac{hc}{\lambda_2}$, con $hc=1240\ \mathrm{eV\,nm}=1{,}24\ \mathrm{keV\,nm}$:

$$E_2=\frac{1{,}24\ \mathrm{keV\,nm}}{${length(second)}}=${energy(secondEnergy)}\ \mathrm{keV}$$

**El primer fotón.** Se lleva el resto:

$$E_1=K-E_2=${energy(kinetic)}-${energy(secondEnergy)}=${energy(firstEnergy)}\ \mathrm{keV}$$

Su longitud de onda es

$$\lambda_1=\frac{hc}{E_1}=\frac{1{,}24\ \mathrm{keV\,nm}}{${energy(firstEnergy)}\ \mathrm{keV}}=${length(hc / firstEnergy)}$$

**Comprobación.** $E_1$ es $${energy(firstEnergy / secondEnergy)}$ veces $E_2$. Como $\lambda$ es inversa a la energía, $\lambda_1$ debe ser $\lambda_2$ entre ese número, y lo es.`,
      };
    },
  }),
];
