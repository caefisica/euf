---
title: Corriente radial entre dos cilindros, el campo a un tercio de a + b
topics: [circuitos]
paper: true
---
# pt
Um material ôhmico de condutividade $\sigma$ preenche o espaço entre duas cascas cilíndricas condutoras e coaxiais. As cascas possuem altura $H$ e raios $a$ e $b$ (com $b>2a$). Um instrumento sensível detecta uma corrente uniforme $I_0$ fluindo da casca interna para a casca externa. Tomando $\rho$ como a distância entre um ponto na região do material ôhmico e o eixo comum dos cilindros, o campo elétrico em $\rho=(a+b)/3$ vale:

- [x] $\mathbf E=\dfrac{3I_0}{2\pi(a+b)H\sigma}\hat\rho$
- [ ] $\mathbf E=\dfrac{3I_0}{\pi(a^2-b^2)\sigma}\hat\rho$
- [ ] $\mathbf E=\dfrac{I_0}{6\pi(b-a)H\sigma}\hat\rho$
- [ ] $\mathbf E=\dfrac{I_0}{6\pi(b-a)H\sigma}\hat\varphi$
- [ ] $\mathbf E=\dfrac{I_0}{\pi(a^2-b^2)\sigma}\hat\varphi$

# es
Un material óhmico de conductividad $\sigma$ llena el espacio entre dos cáscaras cilíndricas conductoras y coaxiales. Las cáscaras tienen altura $H$ y radios $a$ y $b$ (con $b>2a$). Un instrumento sensible detecta una corriente uniforme $I_0$ que fluye de la cáscara interna a la externa. Si $\rho$ es la distancia entre un punto del material óhmico y el eje común de los cilindros, el campo eléctrico en $\rho=(a+b)/3$ vale:

# pistas
1. En un material óhmico, $\mathbf J=\sigma\mathbf E$. Basta con hallar la densidad de corriente.
2. La corriente va de una cáscara a la otra. ¿Qué superficie atraviesa a una distancia $\rho$ del eje?
3. Esa superficie es un cilindro de radio $\rho$ y altura $H$. Al final reemplaza $\rho=(a+b)/3$.

# errores

1. Usa el área del anillo, $\pi(b^2-a^2)$, que sería la sección si la corriente fuera paralela al eje. Además, el signo es negativo y el campo apuntaría hacia adentro.
2. Usa la separación $b-a$ en lugar de la distancia al eje. La corriente atraviesa un cilindro de radio $\rho$ y área $2\pi\rho H$.
3. La corriente va de la cáscara interna a la externa, así que $\mathbf E=\mathbf J/\sigma$ es radial, no circular. Además, usa $b-a$ en lugar de la distancia al eje.
4. La corriente es radial, y por eso el campo también lo es, no circular. Además, usa el área del anillo, que corresponde a una corriente paralela al eje.

# solución
Conocemos la corriente, así que hallamos primero la densidad de corriente $\mathbf J$ y después el campo con la ley de Ohm.

**La densidad de corriente.** La corriente sale de la cáscara interna en dirección radial. A una distancia $\rho$ atraviesa un cilindro de área $2\pi\rho H$. La corriente es estacionaria y la carga no se acumula, así que $I_0$ es la misma en todos esos cilindros. $\mathbf J$ es la corriente por unidad de área:

$$\mathbf J=\frac{I_0}{2\pi\rho H}\,\hat\rho$$

**El campo.** En un material óhmico, $\mathbf J=\sigma\mathbf E$. Dividimos entre $\sigma$:

$$\mathbf E=\frac{I_0}{2\pi\rho H\sigma}\,\hat\rho$$

**El punto pedido.** En $\rho=(a+b)/3$ se tiene $2\pi\rho H=\frac23\pi(a+b)H$. Dividir entre $\frac23$ es multiplicar por $\frac32$:

$$\mathbf E=\frac{3I_0}{2\pi(a+b)H\sigma}\,\hat\rho$$

**Comprobación.** La condición $b>2a$ asegura que $(a+b)/3>a$, así que el punto está dentro del material. El campo apunta hacia afuera, como la corriente.

**Error común.** Usar el área del anillo, $\pi(b^2-a^2)$. Esa sería la sección si la corriente fuera paralela al eje.
