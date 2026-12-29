import { family, num, plain, power, ratio, twoFigures } from "../../build/values.ts";

const tex = String.raw;

/** `\ln` of a ratio of whole numbers. */
function logarithm(top: number, bottom: number): string {
  const [a, b] = ratio(top, bottom).split("/");
  return b ? tex`\ln\left(\dfrac{${a}}{${b}}\right)` : tex`\ln${a}`;
}

export const termica = [
  // Liquid helium that boils off to cool a coil.
  family({
    question: "2023-1/te1a",
    printed: { mass: 5, celsius: 31 },
    others: [
      { mass: 4, celsius: 21 },
      { mass: 10, celsius: 26 },
      { mass: 2.5, celsius: 36 },
    ],
    write({ mass, celsius }) {
      const start = celsius + 273;
      const drop = start - 4;
      const heat = mass * 400 * drop;
      const helium = heat / 2e4;
      const litres = (helium / 125) * 1000;
      const whole = (value: number) => `${Math.round(value)} litros`;
      const massText = num(mass, 1);
      return {
        pt: [`${plain(massText)} kg`, `${celsius} °C`],
        answer: whole(litres),
        mistakes: [
          [
            `${plain(num(litres / 1000, 2))} litros`,
            "es el volumen en metros cúbicos. Un metro cúbico son 1000 litros.",
          ],
          [
            whole((litres * (celsius - 4)) / drop),
            `resta $${celsius}-4$ sin pasar la temperatura del ambiente a kelvin.`,
          ],
          [
            whole(helium),
            "es la masa de helio en kilogramos. Un litro de helio líquido pesa solo 0,125 kg, no 1 kg como el agua.",
          ],
          [
            whole(litres / mass),
            "calcula el helio para 1 kg de bobina. Falta multiplicar por la masa.",
          ],
        ],
        solution: tex`
La energía se conserva: el calor que cede la bobina al enfriarse es el que absorbe el helio al evaporarse. El helio ya está en su temperatura de ebullición, así que todo el calor que recibe lo convierte en vapor sin calentarlo. Se desprecia el frío que aún puede aprovecharse del vapor.

**Temperaturas.** En kelvin, la temperatura inicial es $${celsius}+273=${start}\un{K}$. La bobina baja

$$\Delta T=${start}\un{K}-4\un{K}=${drop}\un{K}$$

Una diferencia de $1\,{}^\circ\mathrm C$ es igual a una de $1\un{K}$, y por eso el calor específico $c$ se usa tal como está.

**Calor que cede la bobina.** Con $m=${massText}\un{kg}$ y $c$ constante,

$$Q=mc\,\Delta T=(${massText})(400)(${drop})\un{J}=${power(heat, 2)}\un{J}$$

**Masa de helio evaporada.** El calor latente $L$ es el calor que evapora un kilogramo. De $Q=m_{\mathrm{He}}L$,

$$m_{\mathrm{He}}=\frac QL=\frac{${power(heat, 2)}\un{J}}{2{,}00\times10^4\un{J/kg}}\approx${num(helium, 1)}\un{kg}$$

**Volumen.** La densidad es $\rho=m_{\mathrm{He}}/V$. Se despeja $V$:

$$V=\frac{m_{\mathrm{He}}}{\rho}=\frac{${num(helium, 1)}\un{kg}}{125\un{kg/m^3}}\approx${num(litres / 1000, 3)}\un{m^3}$$

Un metro cúbico son $1000$ litros, así que

$$V\approx${Math.round(litres)}\text{ litros}$$

**Comprobación.** Un litro de helio pesa $0{,}125\un{kg}$ y absorbe $2500\un{J}$ al evaporarse. Con $${Math.round(litres)}$ litros son unos $${power(heat, 1)}\un{J}$, el calor de la bobina.`,
      };
    },
  }),

  // The molar enthalpy of vaporisation from a heater.
  family({
    question: "2022-1/te1a",
    printed: { amperes: 0.5, volts: 12, seconds: 300, grams: 1.8 },
    others: [
      { amperes: 0.8, volts: 15, seconds: 300, grams: 2.7 },
      { amperes: 0.25, volts: 24, seconds: 600, grams: 1.5 },
      { amperes: 1.5, volts: 10, seconds: 240, grams: 1.2 },
    ],
    write({ amperes, volts, seconds, grams }) {
      const energy = amperes * volts * seconds;
      const moles = grams / 18;
      const molar = energy / moles;
      const option = (value: number) => tex`$${power(value, 2)}\un{J}$`;
      const vaporised = tex`$${num(grams, 1)}\un{g}$`;
      return {
        pt: [
          tex`$${num(amperes, 2)}\un{A}$`,
          tex`$${volts}\un{V}$`,
          tex`$${seconds}\un{s}$`,
          vaporised,
        ],
        hints: [vaporised],
        answer: option(molar),
        mistakes: [
          [
            option(energy),
            tex`es la energía que entregó la resistencia. Falta dividirla entre los $${num(moles, 3)}$ moles que se evaporaron.`,
          ],
          [
            option(-molar),
            "tiene el signo al revés. La sustancia recibe calor para evaporarse, así que su entalpía aumenta.",
          ],
          [
            option(energy / grams),
            "es la entalpía por gramo. La pregunta pide la de un mol, que son 18 g.",
          ],
          [option(molar / 60), "usa el tiempo en minutos. Un watt es un joule por segundo."],
        ],
        solution: tex`
**Por qué el calor es la entalpía.** El recipiente está abierto a la atmósfera, así que la presión es constante. La primera ley es $\Delta U=Q-P\Delta V$, donde $P\Delta V$ es el trabajo que hace el vapor al empujar el aire. Entonces

$$Q=\Delta U+P\Delta V=\Delta(U+PV)=\Delta H$$

**Energía que entrega la resistencia.** La potencia es $Vi$ y actúa durante un tiempo $t$:

$$Q=Vit=(${volts}\un{V})(${num(amperes, 2)}\un{A})(${seconds}\un{s})=${energy}\un{J}$$

El líquido ya está en su punto de evaporación, así que toda esa energía lo evapora.

**Moles evaporados.** Un mol tiene una masa de $18\un{g}$:

$$n=\frac{${num(grams, 1)}\un{g}}{18\un{g/mol}}\approx${num(moles, 3)}\un{mol}$$

**Entalpía de un mol.** Se divide la energía entre los moles. Para no perder precisión, se deja $n$ como fracción:

$$\Delta H_m=\frac Qn=${energy}\un{J}\times\frac{18}{${num(grams, 1)}}=${power(molar, 2)}\un{J}$$

El signo es positivo porque la sustancia recibe calor.`,
      };
    },
  }),

  // Ice to cool a cup of tea.
  family({
    question: "2022-1/te4a",
    printed: { tea: 200, final: 65 },
    others: [
      { tea: 300, final: 60 },
      { tea: 250, final: 55 },
      { tea: 150, final: 70 },
    ],
    write({ tea, final }) {
      const lost = tea * (100 - final);
      const perGram = 7.5 + 80 + final;
      const option = (value: number) => tex`$${Math.round(value)}\un{g}$`;
      const ice = lost / perGram;
      return {
        pt: [tex`$${tea}\un{ml}$`, tex`$${final}\un{°C}$`],
        answer: option(ice),
        mistakes: [
          [
            option(lost / 87.5),
            tex`olvida que el hielo, ya fundido, se calienta desde $0$ hasta $${final}\un{°C}$.`,
          ],
          [
            option(lost / (7.5 + final)),
            "olvida el calor latente, el que hace falta para fundir el hielo.",
          ],
          [
            option((tea * final) / perGram),
            tex`usa $${final}\un{°C}$ como lo que se enfría el té. El té se enfría $100-${final}=${100 - final}\un{°C}$.`,
          ],
          [
            option(lost / 187.5),
            tex`calienta el hielo hasta $100\un{°C}$. Solo llega a la temperatura final de la mezcla.`,
          ],
        ],
        solution: tex`
**La idea.** La taza no cuenta y se supone que no se pierde calor al ambiente. El calor que pierde el té es el que gana el hielo.

**Calor que pierde el té.** Es básicamente agua, así que $${tea}\un{ml}$ son $${tea}\un{g}$ y su calor específico es $1\un{cal/g°C}$:

$$Q=(${tea})(1)(100-${final})\un{cal}=${lost}\un{cal}$$

**Calor que gana cada gramo de hielo.** Pasa por tres etapas:

- El hielo sube de $-15$ a $0\un{°C}$: $0{,}5\times15=7{,}5\un{cal}$.
- Se funde a $0\un{°C}$: $80\un{cal}$.
- El agua que resulta sube de $0$ a $${final}\un{°C}$: $1\times${final}=${final}\un{cal}$.

En total, cada gramo absorbe

$$q=7{,}5+80+${final}=${num(perGram, 1)}\un{cal}$$

**La masa.** De $Q=m\,q$,

$$m=\frac Qq=\frac{${lost}\un{cal}}{${num(perGram, 1)}\un{cal/g}}\approx${Math.round(ice)}\un{g}$$

**Comprobación.** La etapa que más cuenta es fundir el hielo. Fundir un gramo cuesta lo mismo que calentar 80 gramos de agua un grado.`,
      };
    },
  }),

  // The most heat a refrigerator can take out.
  family({
    question: "2024-1/te3a",
    printed: { watts: 100, cold: 270, hot: 300, minutes: 10 },
    others: [
      { watts: 200, cold: 250, hot: 300, minutes: 5 },
      { watts: 150, cold: 270, hot: 300, minutes: 20 },
      { watts: 50, cold: 264, hot: 297, minutes: 30 },
    ],
    write({ watts, cold, hot, minutes }) {
      const seconds = minutes * 60;
      const work = watts * seconds;
      const performance = cold / (hot - cold);
      const option = (value: number) => tex`$${power(value)}\un{J}$`;
      return {
        pt: [
          `${watts} watts`,
          tex`$${cold}\un{K}$`,
          tex`$${hot}\un{K}$`,
          tex`$\Delta t=${minutes}\un{min}$`,
        ],
        answer: option(work * performance),
        mistakes: [
          [
            option((work * hot) / (hot - cold)),
            tex`es $Q_h$, el calor que sale al ambiente. Incluye el trabajo del motor.`,
          ],
          [
            option(watts * minutes * performance),
            "usa el tiempo en minutos. Un watt es un joule por segundo.",
          ],
          [
            option((work * (hot - cold)) / hot),
            tex`usa la eficiencia de un motor, $1-T_c/T_h$, en vez del desempeño de un refrigerador.`,
          ],
          [
            option((work * cold) / hot),
            tex`multiplica el trabajo por $T_c/T_h$. Esa razón es $Q_c/Q_h$, no $Q_c/W$.`,
          ],
        ],
        solution: tex`
**El desempeño.** Es el calor que se saca de la fuente fría entre el trabajo del motor:

$$K=\frac{Q_c}W$$

La energía se conserva en cada ciclo, así que el calor que sale al ambiente es $Q_h=Q_c+W$, y $W=Q_h-Q_c$.

**El caso ideal.** El mejor refrigerador es el de Carnot. Es reversible, así que la entropía total no cambia. La que pierde el congelador es la que gana el ambiente:

$$\frac{Q_c}{T_c}=\frac{Q_h}{T_h}\quad\Rightarrow\quad Q_h=Q_c\frac{T_h}{T_c}$$

Se reemplaza en $W=Q_h-Q_c$:

$$W=Q_c\left(\frac{T_h}{T_c}-1\right)=Q_c\,\frac{T_h-T_c}{T_c}\quad\Rightarrow\quad K=\frac{T_c}{T_h-T_c}$$

$$K=\frac{${cold}}{${hot}-${cold}}=${ratio(cold, hot - cold)}$$

**El trabajo.** Un watt es un joule por segundo, y $${minutes}\un{min}=${seconds}\un{s}$:

$$W=P\,\Delta t=(${watts}\un{W})(${seconds}\un{s})=${power(work)}\un{J}$$

**El calor.**

$$Q_c=KW=${ratio(cold, hot - cold)}\times${power(work)}\un{J}\approx${power(work * performance)}\un{J}$$

**Comprobación.** El refrigerador mueve más calor que el trabajo que gasta. Es normal: no crea ese calor, solo lo lleva de un lugar a otro.`,
      };
    },
  }),

  // The entropy of mixing two portions of a liquid.
  family({
    question: "2024-1/te4a",
    printed: { hot: 2 },
    others: [{ hot: 3 }, { hot: 4 }, { hot: 5 }],
    write({ hot }) {
      const option = (top: number, bottom: number) => tex`$\Delta S=mc${logarithm(top, bottom)}$`;
      const final = ratio(1 + hot, 2);
      return {
        pt: [`$T$ e $${hot}T$`],
        es: [`$T$ y $${hot}T$`],
        answer: option((1 + hot) ** 2, 4 * hot),
        mistakes: [
          [
            tex`$\Delta S=0$`,
            "vale para un proceso reversible en un sistema aislado. Mezclar líquidos a distinta temperatura es irreversible.",
          ],
          [
            option(1 + hot, 2),
            "es solo lo que gana la porción fría. Falta sumar lo que pierde la caliente.",
          ],
          [
            option(2 * hot, 1 + hot),
            "es solo la porción caliente, y además con el signo cambiado: esa porción pierde entropía.",
          ],
          [
            option(hot, 1),
            tex`compara las dos temperaturas iniciales. La entropía depende de cómo llega cada porción a la temperatura final.`,
          ],
        ],
        solution: tex`
**Temperatura final.** El calor que gana la porción fría es el que pierde la caliente. Las dos tienen la misma masa y el mismo calor específico:

$$mc(T_f-T)=mc(${hot}T-T_f)\quad\Rightarrow\quad 2T_f=${1 + hot}T\quad\Rightarrow\quad T_f=\frac{${1 + hot}}2T$$

**Entropía de una porción.** La entropía es función de estado, así que se puede calcular por un camino reversible entre los mismos estados. En él $\dd Q=mc\,\dd T'$, y

$$\Delta S=\int_{T_i}^{T_f}\frac{mc\,\dd T'}{T'}=mc\ln\frac{T_f}{T_i}$$

**Las dos porciones.**

$$\Delta S_{\text{fría}}=mc\ln\frac{${1 + hot}T/2}{T}=mc\,${logarithm(1 + hot, 2)}$$

$$\Delta S_{\text{caliente}}=mc\ln\frac{${1 + hot}T/2}{${hot}T}=mc\,${logarithm(1 + hot, 2 * hot)}$$

La segunda es negativa, porque esa porción se enfría.

**La suma.** La suma de logaritmos es el logaritmo del producto:

$$\Delta S=mc\ln\left(${final.includes("/") ? tex`\frac{${1 + hot}}2` : final}\times\frac{${1 + hot}}{${2 * hot}}\right)=mc\ln\left(\frac{${(1 + hot) ** 2}}{${4 * hot}}\right)$$

$$\Delta S=mc\,${logarithm((1 + hot) ** 2, 4 * hot)}$$

**Comprobación.** El número dentro del logaritmo es mayor que 1, así que la entropía total aumenta, como en todo proceso irreversible de un sistema aislado.`,
      };
    },
  }),

  // The final temperature of two bodies whose heat capacity grows with T.
  family({
    question: "2025-1/te2a",
    printed: { hot: 2, root: tex`\sqrt{\dfrac52}\,T_0`, mean: tex`\dfrac{3T_0}{2}` },
    others: [
      { hot: 3, root: tex`\sqrt5\,T_0`, mean: "2T_0" },
      { hot: 7, root: "5T_0", mean: "4T_0" },
      { hot: 4, root: tex`\sqrt{\dfrac{17}2}\,T_0`, mean: tex`\dfrac{5T_0}{2}` },
    ],
    write({ hot, root, mean }) {
      const option = (value: string) => tex`$T_{\mathrm{eq}}=${value}$`;
      const squares = 1 + hot * hot;
      const decimal = Math.sqrt(squares / 2);
      return {
        pt: [`$${hot}T_0$`],
        answer: option(root),
        mistakes: [
          [
            option(mean),
            "es el promedio de las dos temperaturas. Solo vale si la capacidad térmica no cambia con la temperatura.",
          ],
          [
            option(tex`\sqrt{${squares}}\,T_0`),
            "olvida que al final son dos cuerpos los que están a esa temperatura.",
          ],
          [
            option(hot === 4 ? tex`\dfrac{T_0}{2}` : tex`\sqrt{${hot}}\,T_0`),
            hot === 4
              ? "es más baja que las dos temperaturas iniciales. La final tiene que quedar entre ellas."
              : "es la media geométrica. Sale si la entropía se conserva y la capacidad térmica es constante. Aquí se conserva la energía.",
          ],
          [
            option("T_0"),
            "supone que el cuerpo frío no se calienta. Entonces el caliente no podría ceder calor.",
          ],
        ],
        solution: tex`
**Qué se conserva.** El sistema está aislado y el volumen no cambia, así que no hay calor de afuera ni trabajo. La energía interna total se conserva: el calor que gana un cuerpo es el que pierde el otro.

**Energía de cada cuerpo.** A volumen constante, $\dd U=C_v\dd T$. Como $C_v$ depende de $T$, hay que integrar:

$$\Delta U=\int_{T_i}^{T_{\mathrm{eq}}}BT\,\dd T=\frac B2\left(T_{\mathrm{eq}}^2-T_i^2\right)$$

**Balance.** La suma de los dos cambios es cero:

$$\frac B2\left(T_{\mathrm{eq}}^2-T_0^2\right)+\frac B2\left(T_{\mathrm{eq}}^2-(${hot}T_0)^2\right)=0$$

Se cancela $\frac B2$ y se juntan los términos:

$$2T_{\mathrm{eq}}^2=T_0^2+${hot * hot}T_0^2=${squares}T_0^2$$

$$T_{\mathrm{eq}}=\sqrt{\frac{${squares}}2}\,T_0${Number.isInteger(decimal) || hot === 3 ? `=${root}` : ""}$$

**Comprobación.** Son unas $${num(decimal, 2)}\,T_0$, entre $T_0$ y $${hot}T_0$. Queda por encima del promedio $${num((1 + hot) / 2, 1)}\,T_0$, porque el cuerpo caliente tiene más capacidad térmica y pesa más.`,
      };
    },
  }),

  // The conductivity of a bar between two temperatures.
  family({
    question: "2022-2/te3a",
    printed: { metres: 1, area: 10, hot: 500, cold: 300, current: 50 },
    others: [
      { metres: 0.5, area: 20, hot: 400, cold: 300, current: 80 },
      { metres: 1.5, area: 10, hot: 450, cold: 300, current: 40 },
      { metres: 0.8, area: 5, hot: 600, cold: 350, current: 25 },
    ],
    write({ metres, area, hot, cold, current }) {
      const drop = hot - cold;
      const conductivity = (current * metres) / (area * 1e-4 * drop);
      const option = (value: number) => `${Math.round(value)} W/m·K`;
      const three = (value: number) => value.toPrecision(3).replace(".", "{,}");
      const squareMetres = tex`${num(area / 10, 2)}\times10^{-3}\un{m^2}`;
      return {
        pt: [
          tex`$${three(metres)}\un{m}$`,
          tex`$${three(area)}\un{cm^2}$`,
          tex`$${hot}\un{K}$`,
          tex`$${cold}\un{K}$`,
          tex`$${three(current)}\un{J/s}$`,
        ],
        answer: option(conductivity),
        mistakes: [
          [
            option((conductivity * drop) / hot),
            tex`usa la temperatura caliente, $${hot}\un{K}$, en vez de la diferencia.`,
          ],
          [
            option((conductivity * drop) / cold),
            tex`usa la temperatura fría, $${cold}\un{K}$, en vez de la diferencia.`,
          ],
          [option(conductivity / metres), "olvida multiplicar por la longitud de la barra."],
          [
            option(conductivity / 10),
            tex`pasa mal el área: $1\un{cm^2}$ son $10^{-4}\un{m^2}$, no $10^{-3}\un{m^2}$.`,
          ],
        ],
        solution: tex`
**Ley de Fourier.** La corriente de calor $\dot Q$ que cruza la barra es proporcional al área $A$ y a lo rápido que cae la temperatura. La constante $k$ es la conductividad térmica:

$$\dot Q=-kA\,\frac{\dd T}{\dd x}$$

**Régimen estacionario.** Los extremos no cambian de temperatura, porque su capacidad térmica es infinita. En el vacío no hay aire que se lleve calor por los costados. Después de mucho tiempo, la misma $\dot Q$ cruza todas las secciones, y la temperatura cae de forma pareja a lo largo de $L$:

$$\dot Q=kA\,\frac{\Delta T}{L}\quad\Rightarrow\quad k=\frac{\dot Q\,L}{A\,\Delta T}$$

**Datos en unidades del SI.** Como $1\un{cm^2}=10^{-4}\un{m^2}$,

$$A=${three(area)}\un{cm^2}=${squareMetres}$$

$$\Delta T=${hot}\un{K}-${cold}\un{K}=${drop}\un{K}$$

**Resultado.**

$$k=\frac{(${three(current)}\un{W})(${three(metres)}\un{m})}{(${squareMetres})(${drop}\un{K})}$$

$$k=\frac{${three(current * metres)}}{${three(area * 1e-4 * drop)}}\un{W/(m\cdot K)}=${Math.round(conductivity)}\un{W/(m\cdot K)}$$

**Comprobación.** Las unidades salen bien: $\un{W\cdot m/(m^2\cdot K)}=\un{W/(m\cdot K)}$. El valor es propio de un metal: el del cobre está cerca de $400$.`,
      };
    },
  }),

  // The partial pressures of argon and neon, from their masses.
  family({
    question: "2022-2/te1a",
    printed: { argon: 1, neon: 1 },
    others: [
      { argon: 20, neon: 30 },
      { argon: 80, neon: 60 },
      { argon: 50, neon: 20 },
    ],
    write({ argon, neon }) {
      const equal = argon === neon;
      const masses = neon / argon;
      const option = (value: number) => tex`$P_{\text{Ne}}/P_{\text{Ar}}=${twoFigures(value)}$`;
      const moles = (mass: number, molar: number) => num(mass / molar, 2);
      return {
        pt: equal
          ? ["iguais massas totais de argônio", ") e de neônio"]
          : [tex`$${argon}\un{g}$ de argônio`, tex`) e $${neon}\un{g}$ de neônio`],
        es: equal
          ? ["masas totales iguales de argón", ") y de neón"]
          : [tex`$${argon}\un{g}$ de argón`, tex`) y $${neon}\un{g}$ de neón`],
        hints: [
          equal
            ? "Si las masas son iguales, ¿qué gas tiene más moles: el de masa molar grande o el de masa molar chica?"
            : "Los moles de cada gas son su masa entre su masa molar.",
        ],
        answer: option(2 * masses),
        mistakes: [
          [
            option(masses),
            "compara las masas. La presión depende del número de moles, no de la masa.",
          ],
          [
            option(masses / 2),
            "divide las masas molares al revés. Con la misma masa hay más moles del gas más liviano.",
          ],
          [option(1 / (2 * masses)), "es la razón al revés, la del argón entre el neón."],
          [
            option(2),
            "compara solo las masas molares. Eso basta cuando hay la misma masa de los dos gases, y aquí no la hay.",
          ],
        ],
        solution: tex`
**Ley de Dalton.** En una mezcla de gases ideales, cada gas ejerce la presión que tendría si ocupara solo el recipiente. Esa es su presión parcial:

$$P_iV=n_iRT\quad\Rightarrow\quad P_i=n_i\,\frac{RT}{V}$$

**Razón de presiones.** Los dos gases tienen el mismo volumen y la misma temperatura. El factor $RT/V$ se cancela:

$$\frac{P_{\text{Ne}}}{P_{\text{Ar}}}=\frac{n_{\text{Ne}}}{n_{\text{Ar}}}$$

**Número de moles.** Es la masa del gas entre su masa molar:

$$n_{\text{Ne}}=\frac{${neon}\un{g}}{20\un{g/mol}}=${moles(neon, 20)}\un{mol}$$

$$n_{\text{Ar}}=\frac{${argon}\un{g}}{40\un{g/mol}}=${moles(argon, 40)}\un{mol}$$

**Resultado.**

$$\frac{P_{\text{Ne}}}{P_{\text{Ar}}}=\frac{${moles(neon, 20)}}{${moles(argon, 40)}}=${twoFigures(2 * masses)}$$

**Comprobación.** Con la misma masa de los dos, la razón sería $40/20=2$. Aquí la masa de neón es $${twoFigures(masses)}$ veces la de argón, y $2\times${twoFigures(masses)}=${twoFigures(2 * masses)}$.`,
      };
    },
  }),

  // The entropy a gas gains when its pressure grows at constant volume.
  family({
    question: "2023-1/te4a",
    printed: { times: 4 },
    others: [{ times: 3 }, { times: 5 }, { times: 8 }],
    write({ times }) {
      const answer = tex`1{,}5R\ln(${times})`;
      return {
        pt: [`$${times}P_0$`],
        answer: `$${answer}$`,
        mistakes: [
          [
            tex`$2{,}5R\ln(${times})$`,
            "usa el calor específico a presión constante. Aquí lo constante es el volumen.",
          ],
          [
            tex`$R\ln(${times})$`,
            tex`usa $R$ en vez de $C_V$. En un gas monoatómico, $C_V=\frac32R$ por mol.`,
          ],
          [
            tex`$${num(1.5 * (times - 1), 1)}R$`,
            "divide todo el calor entre la temperatura inicial. La temperatura crece durante el proceso, así que hay que integrar.",
          ],
          [
            tex`$-1{,}5R\ln(${times})$`,
            "tiene el signo al revés. El gas recibe calor, así que su entropía aumenta.",
          ],
        ],
        solution: tex`
La entropía es función de estado, así que $\Delta S$ se calcula por un calentamiento reversible a volumen constante, con $\dd S=\delta Q/T$.

**Calor recibido.** A volumen constante el gas no hace trabajo, y la primera ley deja $\delta Q=\dd U$. Un mol de gas ideal monoatómico tiene $U=\frac32RT$:

$$\delta Q=C_V\dd T,\qquad C_V=\frac32R$$

**Cambio de entropía.** Se integra desde la temperatura inicial $T_0$ hasta la final $T_f$:

$$\Delta S=\int_{T_0}^{T_f}\frac{\delta Q}{T}=\frac32R\int_{T_0}^{T_f}\frac{\dd T}{T}=\frac32R\ln\frac{T_f}{T_0}$$

**Razón de temperaturas.** La ecuación de estado de un mol es $PV=RT$. El volumen es $V_0$ en los dos estados:

$$\frac{T_f}{T_0}=\frac{(${times}P_0)V_0/R}{P_0V_0/R}=${times}$$

**Resultado.**

$$\Delta S=\frac32R\ln(${times})=${answer}$$

**Comprobación.** El gas recibe calor, así que su entropía sube: $1{,}5\ln${times}\approx${num(1.5 * Math.log(times), 2)}$ es positivo.`,
      };
    },
  }),

  // The entropy of water, of a reservoir and of the universe.
  family({
    question: "2023-2/te3a",
    printed: { kilos: 1, start: 0, end: 100, log: [3, 10], share: 4 },
    others: [
      { kilos: 2, start: 0, end: 100, log: [3, 10], share: 4 },
      { kilos: 3, start: 27, end: 87, log: [18, 100], share: 6 },
      { kilos: 0.5, start: 7, end: 77, log: [22, 100], share: 5 },
    ],
    write({ kilos, start, end, log: [top, bottom], share }) {
      const [initial, final] = [start + 273, end + 273] as [number, number];
      const rise = end - start;
      const capacity = kilos * 4000;
      const water = Math.round((capacity * top!) / bottom!);
      const reservoir = capacity / share;
      const universe = water - reservoir;
      const option = (...values: number[]) => tex`$${values.join(tex`,\ `)}$`;
      const degrees = (value: number) => tex`$${value}\,^\circ\mathrm C$`;
      return {
        pt: [
          tex`$${num(kilos, 1)}\ \mathrm{kg}$ a ${degrees(start)}`,
          `até ${degrees(end)}`,
          `térmico a ${degrees(end)}`,
          tex`\ln\left(\frac{${final}}{${initial}}\right)\approx\frac{${top}}{${bottom}}`,
          tex`\frac{${rise}}{${final}}\approx\frac1${share}`,
        ],
        es: [
          tex`$${num(kilos, 1)}\ \mathrm{kg}$ a ${degrees(start)}`,
          `hasta ${degrees(end)}`,
          `térmico a ${degrees(end)}`,
          tex`\ln\left(\frac{${final}}{${initial}}\right)\approx\frac{${top}}{${bottom}}`,
          tex`\frac{${rise}}{${final}}\approx\frac1${share}`,
        ],
        answer: option(water, -reservoir, universe),
        mistakes: [
          [
            option(reservoir, -reservoir, 0),
            "usa la temperatura del reservorio también para el agua. La del agua cambia, así que hay que integrar.",
          ],
          [
            option(water, -reservoir, 0),
            "supone que la entropía del universo no cambia. Eso solo pasa en un proceso reversible.",
          ],
          [
            option(water, -reservoir, -water - reservoir),
            "suma mal las dos variaciones. La del agua es positiva, y la del universo no puede ser negativa.",
          ],
          [
            option(water, 0, water),
            "olvida el reservorio. Su temperatura no cambia, pero pierde calor y con él entropía.",
          ],
        ],
        solution: tex`
La entropía es función de estado. El proceso real es irreversible, pero $\Delta S$ de cada cuerpo se puede calcular por un camino reversible con los mismos estados inicial y final, con $\dd S=\delta Q/T$.

**Capacidad térmica del agua.** El calor específico es por gramo y por kelvin, y la masa es $m=${kilos * 1000}\ \mathrm g$:

$$mc=${kilos * 1000}\cdot4=${capacity}\ \mathrm{J/K}$$

**Agua.** Para subir $\dd T$ recibe $\delta Q=mc\dd T$. Va de $${start}+273=${initial}\ \mathrm K$ a $${end}+273=${final}\ \mathrm K$:

$$\Delta S_a=\int_{${initial}}^{${final}}\frac{mc\dd T}{T}=mc\ln\frac{${final}}{${initial}}$$

$$\Delta S_a\approx${capacity}\cdot\frac{${top}}{${bottom}}=${water}\ \mathrm{J/K}$$

**Reservorio.** Entrega el calor que el agua recibe, $Q=mc\,(T_f-T_i)=${capacity}\cdot${rise}\ \mathrm J$. Su temperatura es siempre $${final}\ \mathrm K$, y el signo es negativo porque pierde calor:

$$\Delta S_r=-\frac{Q}{${final}}=-${capacity}\cdot\frac{${rise}}{${final}}\approx-${capacity}\cdot\frac1${share}=-${reservoir}\ \mathrm{J/K}$$

**Universo.** Solo cambian el agua y el reservorio, y la entropía se suma:

$$\Delta S_u=${water}-${reservoir}=${universe}\ \mathrm{J/K}$$

**Comprobación.** El proceso es irreversible, así que la entropía del universo tiene que aumentar, y aumenta.

**Un detalle del enunciado.** El calor específico está impreso como $4\ \mathrm{J/g}$. Falta el kelvin: debe ser $4\ \mathrm{J/(g\,K)}$.`,
      };
    },
  }),

  // The entropy of two gases that reach the same temperature.
  family({
    question: "2025-1/te4a",
    printed: { hot: 4 },
    others: [{ hot: 6 }, { hot: 8 }, { hot: 9 }],
    write({ hot }) {
      const option = (top: number, bottom: number) => tex`$\Delta S=C_v${logarithm(top, bottom)}$`;
      const sum = 1 + hot;
      return {
        pt: [`$${hot}T_0$`],
        answer: option(sum ** 2, 4 * hot),
        mistakes: [
          [
            tex`$\Delta S=0$`,
            "vale para un proceso reversible en un sistema aislado. Aquí el calor pasa entre dos temperaturas distintas, y eso es irreversible.",
          ],
          [
            option(sum, 2),
            "es solo lo que gana el gas frío. Falta sumar lo que pierde el caliente.",
          ],
          [
            option(2 * hot, sum),
            "es solo el gas caliente, y con el signo cambiado: ese gas pierde entropía.",
          ],
          [
            option(hot, 1),
            "compara las dos temperaturas iniciales. Importa cómo llega cada gas a la temperatura final.",
          ],
        ],
        solution: tex`
**Temperatura final.** El sistema está aislado y la pared es rígida, así que no hay trabajo. El calor que gana el gas frío es el que pierde el caliente:

$$C_v(T_f-T_0)=C_v(${hot}T_0-T_f)$$

El factor $C_v$ se cancela y queda $2T_f=${sum}T_0$:

$$T_f=\frac{${sum}}2\,T_0$$

**Entropía de un gas.** El proceso es irreversible, pero la entropía es función de estado. Se calcula con un calentamiento reversible a volumen constante, en el que $\delta Q=C_v\dd T$:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{C_v\dd T}T=C_v\ln\frac{T_f}{T_i}$$

**Total.** Un gas parte de $T_0$ y el otro de $${hot}T_0$:

$$\Delta S=C_v\ln\frac{${sum}}{2}+C_v\ln\frac{${sum}}{${2 * hot}}$$

La suma de logaritmos es el logaritmo del producto:

$$\Delta S=C_v\ln\left(\frac{${sum}}2\cdot\frac{${sum}}{${2 * hot}}\right)=C_v${logarithm(sum ** 2, 4 * hot)}$$

**Comprobación.** El sistema está aislado y el proceso es irreversible, así que $\Delta S$ debe ser positivo. Lo es, porque el número dentro del logaritmo es mayor que 1.`,
      };
    },
  }),
];
