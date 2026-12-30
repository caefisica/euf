---
title: Temperatura de un cuerpo negro en la órbita terrestre
topics: [cuantos]
paper: true
---
# pt
Considere um corpo negro esférico de raio $r$ colocado em órbita circular em torno do Sol. O raio da órbita é igual à distância média Terra-Sol $d$. Sabendo que a temperatura na superfície do Sol é $T_\odot$, e que o raio do Sol é $R_\odot$, qual é a temperatura em que o corpo negro entra em equilíbrio com a radiação solar? (Suponha que, no equilíbrio, todos os pontos do corpo negro estejam à mesma temperatura.)

- [x] $\sqrt{\dfrac{R_\odot}{2d}}T_\odot$
- [ ] $\dfrac{r}{2d}T_\odot$
- [ ] $\sqrt{\dfrac{r}{2d}}T_\odot$
- [ ] $T_\odot$
- [ ] $\dfrac{R_\odot}{2d}T_\odot$

# es
Considera un cuerpo negro esférico de radio $r$ en órbita circular alrededor del Sol. El radio de la órbita es igual a la distancia media Tierra-Sol $d$. La temperatura en la superficie del Sol es $T_\odot$ y el radio del Sol es $R_\odot$. ¿A qué temperatura entra el cuerpo negro en equilibrio con la radiación solar? (Supón que, en el equilibrio, todos los puntos del cuerpo negro están a la misma temperatura.)

# pistas
1. En equilibrio, la potencia que el cuerpo absorbe es igual a la que emite.
2. La potencia total del Sol se reparte sobre una esfera de radio $d$.
3. El cuerpo intercepta la luz con su sección circular $\pi r^2$, pero emite por toda su superficie $4\pi r^2$.

# errores

1. Depende del radio $r$ del cuerpo. Lo que absorbe y lo que emite crecen los dos con $r^2$, y $r$ se cancela.
2. La raíz es correcta, pero lleva $r$ en lugar de $R_\odot$. Lo que absorbe y lo que emite crecen los dos con $r^2$, y $r$ se cancela.
3. Solo ocurriría pegado al Sol y rodeado de él. A la distancia $d$ la radiación llega mucho más débil.
4. Falta la raíz. El balance da $T^4$ proporcional a $\frac{R_\odot^2}{d^2}$, y la raíz cuarta deja $\sqrt{\frac{R_\odot}{2d}}$.

# solución
En equilibrio, la potencia que el cuerpo absorbe es igual a la que emite.

**Paso 1: lo que emite el Sol.** Lo tratamos como un cuerpo negro. La ley de Stefan-Boltzmann da $\sigma T_\odot^4$ por unidad de área, y su superficie es $4\pi R_\odot^2$:

$$P_\odot=\sigma T_\odot^4\,4\pi R_\odot^2$$

**Paso 2: lo que llega a la órbita.** A la distancia $d$ esa potencia se reparte sobre una esfera de área $4\pi d^2$. La intensidad es

$$I=\frac{P_\odot}{4\pi d^2}=\sigma T_\odot^4\,\frac{R_\odot^2}{d^2}$$

**Paso 3: lo que absorbe el cuerpo.** Los rayos llegan casi paralelos, porque $d\gg r$. El cuerpo intercepta los que pasan por su sección circular, de área $\pi r^2$, y por ser negro los absorbe todos:

$$P_\text{abs}=\sigma T_\odot^4\,\frac{R_\odot^2}{d^2}\,\pi r^2$$

**Paso 4: lo que emite el cuerpo.** Todos sus puntos están a la temperatura $T$, así que emite por toda su superficie:

$$P_\text{em}=\sigma T^4\,4\pi r^2$$

**Paso 5: el equilibrio.** Igualamos y cancelamos $\sigma\pi r^2$:

$$T_\odot^4\,\frac{R_\odot^2}{d^2}=4T^4\quad\Rightarrow\quad T^4=T_\odot^4\,\frac{R_\odot^2}{4d^2}$$

Sacamos la raíz cuarta. Como $\dfrac{R_\odot^2}{4d^2}=\left(\dfrac{R_\odot}{2d}\right)^2$, queda una raíz cuadrada:

$$T=\sqrt{\frac{R_\odot}{2d}}\,T_\odot$$

**Comprobación.** Con $R_\odot=7{,}0\times10^8\ \mathrm m$, $d=1{,}5\times10^{11}\ \mathrm m$ y $T_\odot=5800\ \mathrm K$ sale $T\approx280\ \mathrm K$, cerca de $7\ ^\circ\mathrm C$. Es parecida a la temperatura media de la Tierra.

**Error común.** Dejar $r$ en la respuesta. Un cuerpo más grande absorbe más, pero también emite más, en la misma proporción. El otro error es usar la misma área para absorber y para emitir: la sección $\pi r^2$ es la cuarta parte de la superficie.
