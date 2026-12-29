import { family, num, ratio, times } from "../../build/values.ts";

const tex = String.raw;

/** The square root of a whole number, without the sign when it is exact. */
function root(value: number): string {
  const exact = Math.sqrt(value);
  if (Number.isInteger(exact)) return String(exact);
  return value < 10 ? tex`\sqrt${value}` : tex`\sqrt{${value}}`;
}

/** A coefficient in front of a state, which leaves out the 1. */
const coefficient = (value: number) => (value === 1 ? "" : String(value));

export const cuantica = [
  // The energies of a spin in a field along two axes.
  family({
    question: "2025-2/mq5a",
    printed: { x: 2, z: 1 },
    others: [
      { x: 3, z: 1 },
      { x: 2, z: 3 },
      { x: 3, z: 4 },
    ],
    write({ x, z }) {
      const size = root(x ** 2 + z ** 2);
      const option = (value: string) => tex`$\pm${value === "1" ? "" : value}\hbar\omega_0$`;
      const field = (value: number) => times(value, 1, "B_0");
      const s = (value: number) => coefficient(value);
      return {
        pt: [`(${field(x)},0,${field(z)})`],
        answer: option(size),
        mistakes: [
          [option(root(x + z)), "suma las componentes del campo sin elevarlas al cuadrado."],
          [
            option(String(z)),
            tex`cuenta solo la componente $z$. La componente $x$ también cambia la energía.`,
          ],
          [
            option(String(x + z)),
            "suma las componentes como si fueran paralelas. Son perpendiculares.",
          ],
          [
            option(tex`\dfrac{${size}}2`),
            tex`cuenta dos veces el $\frac12$ del espín, que ya está en $\omega_0=\gamma B_0/2$.`,
          ],
        ],
        solution: tex`
**Hamiltoniano.** El campo tiene componentes en $x$ y en $z$:

$$H=-\gamma\left(${field(x)}S_x+${field(z)}S_z\right)$$

Con $S_x=\tfrac\hbar2\sigma_x$ y $S_z=\tfrac\hbar2\sigma_z$, el factor común es $\gamma B_0\hbar/2=\hbar\omega_0$:

$$H=-\hbar\omega_0\left(${s(x)}\sigma_x+${s(z)}\sigma_z\right)=-\hbar\omega_0\begin{pmatrix}${z}&${x}\\${x}&-${z}\end{pmatrix}$$

**Autovalores.** Su suma es la traza, que vale cero, así que son $\pm E$. Su producto, $-E^2$, es el determinante:

$$-E^2=(\hbar\omega_0)^2\,(-${z ** 2}-${x ** 2})$$

$$E=\pm${size}\,\hbar\omega_0$$

**Comprobación.** El espín medido a lo largo del campo vale $\pm\hbar/2$, así que $E=\mp\gamma\hbar|\vec B|/2$. Con $|\vec B|=\sqrt{${x ** 2}+${z ** 2}}\,B_0$ sale lo mismo.`,
      };
    },
  }),

  // The mean of L squared in a sum of two spherical harmonics.
  family({
    question: "2026-1/mq7a",
    printed: { a: 1, l: 3, m: 2, b: 1, k: 2, j: 1 },
    others: [
      { a: 2, l: 2, m: 1, b: 1, k: 1, j: 0 },
      { a: 3, l: 1, m: 0, b: 1, k: 3, j: 2 },
      { a: 1, l: 4, m: 3, b: 2, k: 2, j: 0 },
    ],
    write({ a, l, m, b, k, j }) {
      const total = a ** 2 + b ** 2;
      const first = l * (l + 1);
      const second = k * (k + 1);
      const sum = a ** 2 * first + b ** 2 * second;
      const angles = tex`(\theta,\varphi)`;
      const state = tex`${coefficient(a)}Y_{${l}${m}}${angles}+${coefficient(b)}Y_{${k}${j}}${angles}`;
      const square = (top: number, bottom = 1) => times(top, bottom, tex`\hbar^2`);
      const option = (top: number, bottom = 1) => `$${square(top, bottom)}$`;
      const norm = total < 10 ? tex`\sqrt${total}` : tex`\sqrt{${total}}`;
      return {
        pt: [tex`\frac1{${norm}}\left[${state}\right]`],
        answer: option(sum, total),
        mistakes: [
          [
            option(a ** 2 * l ** 2 + b ** 2 * k ** 2, total),
            tex`usa $\hbar^2l^2$ en vez de $\hbar^2l(l+1)$.`,
          ],
          [option(sum), tex`olvida dividir entre $${total}$, el factor $1/${norm}$ al cuadrado.`],
          [
            option(first + second, 2),
            "promedia los dos valores como si tuvieran la misma probabilidad.",
          ],
          [
            option(a * first + b * second, a + b),
            "usa los coeficientes como probabilidades, sin elevarlos al cuadrado.",
          ],
        ],
        solution: tex`
Los armónicos esféricos son autofunciones de $L^2$ con autovalor $\hbar^2l(l+1)$:

- $Y_{${l}${m}}$: $l=${l}$ y $L^2=${first}\hbar^2$.
- $Y_{${k}${j}}$: $l=${k}$ y $L^2=${second}\hbar^2$.

**Las probabilidades.** Los armónicos son ortonormales, así que no hay términos cruzados. La probabilidad de cada valor es el cuadrado de su coeficiente, con el factor $1/${norm}$ incluido: $\frac{${a ** 2}}{${total}}$ y $\frac{${b ** 2}}{${total}}$.

**El promedio.** Se suma cada valor por su probabilidad:

$$\langle L^2\rangle=\frac{${a ** 2}}{${total}}(${first}\hbar^2)+\frac{${b ** 2}}{${total}}(${second}\hbar^2)=${square(sum, total)}$$

**Comprobación.** Las probabilidades suman 1 y el resultado está entre $${Math.min(first, second)}\hbar^2$ y $${Math.max(first, second)}\hbar^2$, como todo promedio.`,
      };
    },
  }),

  // The energy left once a well widens slowly.
  family({
    question: "2026-1/mq8a",
    printed: { n: 2 },
    others: [{ n: 3 }, { n: 5 }, { n: 6 }],
    write({ n }) {
      return {
        pt: [`$${n}a$`],
        answer: `$1/${n ** 2}$`,
        mistakes: [
          [
            "$1$",
            "supone que la energía se conserva. Al abrirse despacio, el pozo recibe trabajo de la partícula.",
          ],
          [`$1/${n}$`, "olvida que el ancho va al cuadrado en la energía."],
          [`$${n ** 2}$`, "es la razón al revés. En un pozo más ancho los niveles bajan."],
          [tex`$1/\sqrt${n}$`, "saca una raíz donde va un cuadrado."],
        ],
        solution: tex`
El cambio es lento, así que vale el teorema adiabático: la partícula sigue en el autoestado con el mismo $n$, mientras el nivel cambia con el pozo.

Los niveles de un pozo infinito de ancho $L$ son

$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}$$

Con $n$ fijo, la energía es proporcional a $1/L^2$:

$$\frac{E'}E=\left(\frac a{${n}a}\right)^2=\frac1{${n ** 2}}$$

**Comprobación.** La función de onda siempre tiene $n$ medias ondas en el pozo. Si el ancho se multiplica por ${n}, la longitud de onda también, el momento se divide entre ${n} y la energía $p^2/2m$ se divide entre ${n ** 2}. La energía baja porque la partícula hace trabajo sobre la pared que se aleja.`,
      };
    },
  }),

  // The probability of one projection in a sum of four spherical harmonics.
  family({
    question: "2023-1/mq6a",
    printed: { a: 3, b: 1, c: 1, d: 2 },
    others: [
      { a: 2, b: 1, c: 1, d: 3 },
      { a: 3, b: 2, c: 1, d: 1 },
      { a: 1, b: 3, c: 2, d: 2 },
    ],
    write({ a, b, c, d }) {
      const total = a ** 2 + b ** 2 + c ** 2 + d ** 2;
      const wanted = a ** 2 + b ** 2;
      const angles = tex`(\theta,\varphi)`;
      const option = (top: number) => `$${ratio(top, total)}$`;
      const simplified = ratio(wanted, total);
      const reduced = simplified === `${wanted}/${total}` ? "" : `=${simplified}`;
      return {
        pt: [
          tex`\frac{1}{\sqrt{${total}}}\big[${coefficient(a)}Y_{42}${angles}-${coefficient(b)}Y_{62}`,
          tex`+\,${coefficient(c)}Y_{31}${angles}-${coefficient(d)}Y_{10}`,
        ],
        answer: option(wanted),
        mistakes: [
          [option(a ** 2), tex`cuenta solo $Y_{42}$. $Y_{62}$ también tiene $m=2$.`],
          [option(b ** 2), tex`cuenta solo $Y_{62}$. $Y_{42}$ también tiene $m=2$.`],
          [option(total - wanted), tex`es la probabilidad de que $m$ no sea 2.`],
          [option(0), tex`busca un término con $l=2$. En $Y_{lm}$ el segundo índice es $m$.`],
        ],
        solution: tex`
Los armónicos esféricos son ortonormales. Por eso la probabilidad de cada par $(l,m)$ es el cuadrado de su coeficiente, con el factor $1/\sqrt{${total}}$ incluido.

Los términos con $m=2$ son $Y_{42}$ e $Y_{62}$. Tienen distinto $l$, así que son ortogonales y sus probabilidades se suman:

$$P(m=2)=\frac{${a}^2+(-${b})^2}{${total}}=\frac{${wanted}}{${total}}${reduced}$$

**Comprobación.** Los otros dos dan $P(m=1)=\frac{${c ** 2}}{${total}}$ y $P(m=0)=\frac{${d ** 2}}{${total}}$. El total es $\frac{${wanted}+${c ** 2}+${d ** 2}}{${total}}=1$.`,
      };
    },
  }),

  // The first time a state is orthogonal to how it started.
  family({
    question: "2021-3/mq8a",
    printed: { middle: 3, lowest: -3, highest: 9 },
    others: [
      { middle: 2, lowest: -4, highest: 6 },
      { middle: 4, lowest: -2, highest: 12 },
      { middle: 5, lowest: -1, highest: 7 },
    ],
    write({ middle, lowest, highest }) {
      // The matrix comes with a factor of one half.
      const gap = (highest - lowest) / 2;
      const energy = (value: number) =>
        `${value < 0 ? "-" : ""}${times(Math.abs(value), 2, tex`\hbar\Delta`)}`;
      const instant = (turns: number, over: number) => {
        const [top, under = ""] = ratio(turns, over).split("/") as [string, string?];
        return tex`\dfrac{${top === "1" ? "" : top}\pi}{${under}\Delta}`;
      };
      const option = (turns: number, over: number) => `$${instant(turns, over)}$`;
      return {
        pt: [tex`${middle}&0&0\\0&${lowest}&0\\0&0&${highest}`],
        answer: option(1, gap),
        mistakes: [
          [
            option(2, highest - middle),
            tex`toma $e_1$ como el primer elemento de la diagonal. El enunciado ordena los autovalores de menor a mayor.`,
          ],
          [
            option(1, highest - lowest),
            tex`olvida el factor $\frac12$ que multiplica a la matriz.`,
          ],
          [
            option(2, gap),
            "es el instante en que el estado vuelve a ser el inicial, con las dos fases iguales otra vez.",
          ],
          [
            option(2, middle - lowest),
            tex`usa $e_2$ en vez de $e_3$. El estado inicial no contiene a $\ket{e_2}$.`,
          ],
        ],
        solution: tex`
Se escribe el estado en el tiempo $t$ y se pide que su producto con el estado inicial sea cero.

**Los autovalores.** La matriz es diagonal, así que sus autovalores están en la diagonal, con el factor $\hbar\Delta/2$. El enunciado los numera de menor a mayor:

$$e_1=${energy(lowest)},\quad e_2=${energy(middle)},\quad e_3=${energy(highest)}$$

El estado inicial combina el menor y el mayor.

**La evolución.** Cada autovector de $\hat H$ se multiplica por la fase de su energía:

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(e^{-ie_1t/\hbar}\ket{e_1}+e^{-ie_3t/\hbar}\ket{e_3}\right)$$

**El producto con el estado inicial.** Los vectores $\ket{e_1}$ y $\ket{e_3}$ son ortonormales, y solo quedan los productos de cada uno consigo mismo:

$$\langle\psi(0)|\psi(t)\rangle=\frac12\left(e^{-ie_1t/\hbar}+e^{-ie_3t/\hbar}\right)$$

Se saca la primera fase como factor:

$$=\frac12\,e^{-ie_1t/\hbar}\left(1+e^{-i(e_3-e_1)t/\hbar}\right)$$

**La condición.** El factor de afuera nunca es cero. El paréntesis se anula si

$$e^{-i(e_3-e_1)t/\hbar}=-1$$

Eso ocurre cuando la fase es un múltiplo impar de $\pi$. El menor instante positivo es

$$\frac{(e_3-e_1)\,t'}{\hbar}=\pi\quad\Rightarrow\quad t'=\frac{\pi\hbar}{e_3-e_1}$$

**El valor.** La diferencia de energías es $e_3-e_1=${gap}\hbar\Delta$, así que

$$t'=${instant(1, gap)}$$`,
      };
    },
  }),

  // The mean of L² in a mix of the states 100, 211 and 322 of hydrogen.
  family({
    question: "2021-1/mq5b",
    printed: { first: 1, second: 3 },
    others: [
      { first: 2, second: 1 },
      { first: 1, second: 1, third: 2 },
      { first: 3, second: 1, third: 2 },
    ],
    write({ first, second, third = 1 }: { first: number; second: number; third?: number }) {
      const total = first ** 2 + second ** 2 + third ** 2;
      const [p, d] = [2 * second ** 2, 6 * third ** 2] as [number, number];
      const mean = (top: number, bottom = total) => times(top, bottom, tex`\hbar^2`);
      const signed = d - p;
      const negative = signed < 0 ? "-" : "";
      const state = tex`${coefficient(first)}\psi_{100}-${coefficient(second)}\psi_{211}+${coefficient(third)}\psi_{322}`;
      return {
        pt: [tex`\frac{1}{\sqrt{${total}}}\left(${state}\right)`],
        answer: `$${mean(p + d)}$`,
        mistakes: [
          [
            `$${negative}${mean(Math.abs(signed))}$`,
            tex`usa el coeficiente de $\psi_{211}$ con su signo. Una probabilidad es un módulo al cuadrado y nunca es negativa.`,
          ],
          [
            `$${mean(p / 2 + d / 3)}$`,
            tex`usa $\hbar^2l$ como autovalor. El de $L^2$ es $\hbar^2l(l+1)$.`,
          ],
          [
            `$${mean(p / 2 + (d * 2) / 3)}$`,
            tex`usa $\hbar^2l^2$ como autovalor. El de $L^2$ es $\hbar^2l(l+1)$.`,
          ],
          [
            `$${mean(p + d, 1)}$`,
            tex`olvida el factor $1/\sqrt{${total}}$ del estado, que al cuadrado es $1/${total}$.`,
          ],
        ],
        solution: tex`
**Las probabilidades.** Las autofunciones $\psi_{nlm}$ son ortonormales. La probabilidad de cada una es el módulo al cuadrado de su coeficiente:

$$P_{100}=\frac{${first ** 2}}{${total}},\qquad P_{211}=\frac{(-${second})^2}{${total}}=\frac{${second ** 2}}{${total}},\qquad P_{322}=\frac{${third ** 2}}{${total}}$$

Suman 1, así que el estado está normalizado.

**Los valores de $L^2$.** El segundo índice de $\psi_{nlm}$ es $l$, y cada autofunción cumple $L^2\psi_{nlm}=\hbar^2l(l+1)\psi_{nlm}$:

$$l=0:\ 0,\qquad l=1:\ 2\hbar^2,\qquad l=2:\ 6\hbar^2$$

**El promedio.** Se suma cada valor por su probabilidad:

$$\langle L^2\rangle=\frac1{${total}}\left(${first ** 2}\cdot0+${second ** 2}\cdot2\hbar^2+${third ** 2}\cdot6\hbar^2\right)=\frac{${p + d}}{${total}}\hbar^2$$

${
  ratio(p + d, total) === `${p + d}/${total}`
    ? ""
    : tex`Se simplifica:

$$\langle L^2\rangle=${mean(p + d)}$$

`
}**Comprobación.** El resultado es unas $${num((p + d) / total, 1)}\,\hbar^2$. Está entre $0$ y $6\hbar^2$, el menor y el mayor de los valores posibles.`,
      };
    },
  }),
];
