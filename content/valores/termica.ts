import { family, num, plain, power, ratio } from "../../build/values.ts";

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
];
