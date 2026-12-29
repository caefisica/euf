---
title: Dos niveles de energía, el excitado con degeneración 3
topics: [ensembles]
paper: true
---
# pt
Considere um sistema em equilíbrio térmico com um reservatório à temperatura $T$, descrito pelo ensemble canônico. O sistema possui dois níveis de energia:

- um nível fundamental, de energia $E_0=0$, com degenerescência $g_0=1$;
- um nível excitado, de energia $E_1=\varepsilon$, com degenerescência $g_1=3$.

Assinale a alternativa correta.

- [x] A probabilidade de o sistema estar no nível excitado é $\left(3e^{-\beta\varepsilon}\right)/\left(1+3e^{-\beta\varepsilon}\right)$.
- [ ] A função de partição é $Z=3+e^{-\beta\varepsilon}$.
- [ ] No limite $T\to0$, as probabilidades de ocupação dos níveis são iguais, devido à degenerescência.
- [ ] No limite $T\to\infty$, a probabilidade de ocupação do nível excitado tende a $1/2$.
- [ ] A energia média do sistema é sempre igual a $\varepsilon/3$.

# es
Considera un sistema en equilibrio térmico con un reservorio a temperatura $T$, descrito por el ensamble canónico. El sistema tiene dos niveles de energía:

- un nivel fundamental de energía $E_0=0$, con degeneración $g_0=1$;
- un nivel excitado de energía $E_1=\varepsilon$, con degeneración $g_1=3$.

Marca la alternativa correcta.

- [x] La probabilidad de que el sistema esté en el nivel excitado es $\left(3e^{-\beta\varepsilon}\right)/\left(1+3e^{-\beta\varepsilon}\right)$.
- [ ] La función de partición es $Z=3+e^{-\beta\varepsilon}$.
- [ ] En el límite $T\to0$, las probabilidades de ocupación de los niveles son iguales, debido a la degeneración.
- [ ] En el límite $T\to\infty$, la probabilidad de ocupación del nivel excitado tiende a $1/2$.
- [ ] La energía media del sistema siempre es igual a $\varepsilon/3$.

# pistas
1. La función de partición suma sobre estados, no sobre niveles. ¿Cuántos estados hay en cada nivel?
2. El peso de un nivel es $g\,e^{-\beta E}$, con $\beta=1/\kB T$.
3. Para los límites, mira cuánto vale $e^{-\beta\varepsilon}$ cuando $T\to0$ y cuando $T\to\infty$.

# errores
1. Intercambia las degeneraciones. El 3 corresponde al nivel excitado: $Z=1+3e^{-\beta\varepsilon}$.
2. Cuando $T\to0$, $e^{-\beta\varepsilon}\to0$ y el sistema queda en el nivel fundamental. La degeneración no lo compensa.
3. A temperatura alta se iguala la probabilidad de cada estado, no la de cada nivel. Con 3 de los 4 estados, el nivel excitado tiende a $\frac34$.
4. La energía media depende de la temperatura: es $\varepsilon P_1$, que va de $0$ a $\frac34\varepsilon$.

# solución
En el ensamble canónico, la probabilidad de un estado de energía $E$ es $e^{-\beta E}/Z$, con $\beta=1/\kB T$. La degeneración dice cuántos estados tienen esa energía.

**Función de partición.** $Z$ suma el peso de todos los estados. Los $g_i$ estados de un nivel pesan lo mismo, así que cada nivel aporta su degeneración por el factor de Boltzmann. Con $E_0=0$, $e^{-\beta E_0}=1$:

$$Z=g_0e^{-\beta E_0}+g_1e^{-\beta E_1}=1+3e^{-\beta\varepsilon}$$

**Probabilidad del nivel excitado.** Cada uno de sus 3 estados tiene probabilidad $e^{-\beta\varepsilon}/Z$. Estar en el nivel es estar en cualquiera de ellos, y las probabilidades se suman:

$$P_1=3\cdot\frac{e^{-\beta\varepsilon}}Z=\frac{3e^{-\beta\varepsilon}}{1+3e^{-\beta\varepsilon}}$$

**Las otras afirmaciones son falsas:**

- **Función de partición.** $3+e^{-\beta\varepsilon}$ le pone la degeneración al nivel equivocado.
- **Límite $T\to0$.** $e^{-\beta\varepsilon}\to0$ y $P_1\to0$: todo queda en el nivel fundamental.
- **Límite $T\to\infty$.** $e^{-\beta\varepsilon}\to1$ y $P_1\to\frac34$.
- **Energía media.** $\langle E\rangle=\varepsilon P_1$ depende de $T$: va de $0$ a $\frac34\varepsilon$.

**Comprobación.** A temperatura muy alta, los $1+3=4$ estados son igual de probables. En el nivel excitado hay 3 de ellos, y sale $P_1=\frac34$.

**Error común.** Pensar que a temperatura alta los dos niveles se ocupan por igual, con $1/2$ cada uno. Lo que se iguala es la probabilidad de cada estado, no la de cada nivel.
