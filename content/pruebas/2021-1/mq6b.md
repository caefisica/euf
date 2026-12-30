---
title: "Dos estados de una caja: valores del momento lineal"
topics: [potenciales-1d, evolucion]
paper: true
---
# pt
Uma partícula de massa $m$ está confinada a uma região unidimensional delimitada por $0\le x\le L$. Esse sistema se encontra em um estado descrito pela função de onda

$$\Psi(x,t)=A\sen\left(\frac{2\pi}Lx\right)\exp\left(-i\frac{2\pi^2\hbar}{mL^2}t\right)\allowbreak+B\sen\left(\frac{4\pi}Lx\right)\exp\left(-i\frac{8\pi^2\hbar}{mL^2}t\right)$$

onde A e B são constantes reais que satisfazem a condição de normalização.

Indique a afirmativa correta com relação à situação descrita acima.

- [x] Uma medida do *momentum* linear da partícula irá encontrar apenas dois valores possíveis de magnitudes, que são $p=(2\pi\hbar/L)$ ou $p=(4\pi\hbar/L)$.
- [ ] Como se trata de uma combinação de estados estacionários, a densidade de probabilidade da posição da partícula não varia no tempo.
- [ ] Como é uma soma de autofunções pares, a densidade de probabilidade sempre tem um nó (é nula) no ponto $L/2$.
- [ ] O valor médio do *momentum* linear é $\langle p\rangle=6\pi^2\hbar/L$.
- [ ] Esse é um estado com energia bem definida, dada por $E=\frac{10\pi^2\hbar^2}{mL^2}$.

# es
Una partícula de masa $m$ está confinada a una región unidimensional $0\le x\le L$. El sistema está en un estado descrito por la función de onda

$$\Psi(x,t)=A\sen\left(\frac{2\pi}Lx\right)\exp\left(-i\frac{2\pi^2\hbar}{mL^2}t\right)\allowbreak+B\sen\left(\frac{4\pi}Lx\right)\exp\left(-i\frac{8\pi^2\hbar}{mL^2}t\right)$$

donde A y B son constantes reales que cumplen la condición de normalización.

Indica la afirmación correcta sobre la situación descrita.

- [x] Una medida del momento lineal de la partícula encontrará solo dos valores posibles de magnitud, que son $p=(2\pi\hbar/L)$ o $p=(4\pi\hbar/L)$.
- [ ] Como se trata de una combinación de estados estacionarios, la densidad de probabilidad de la posición de la partícula no varía en el tiempo.
- [ ] Como es una suma de autofunciones pares, la densidad de probabilidad siempre tiene un nodo (es nula) en el punto $L/2$.
- [ ] El valor medio del momento lineal es $\langle p\rangle=6\pi^2\hbar/L$.
- [ ] Es un estado con energía bien definida, dada por $E=\frac{10\pi^2\hbar^2}{mL^2}$.

# pistas
1. Compara cada seno con $\sen\frac{n\pi x}L$: ¿qué niveles de la caja aparecen? ¿Qué energía tiene cada uno?
2. Escribe cada seno como suma de dos ondas, $e^{ikx}$ y $e^{-ikx}$. ¿Qué momento lineal tiene cada onda?
3. Mira las unidades de cada opción y la simetría de los senos respecto de $x=\frac L2$.

# errores

1. Eso vale para un solo estado estacionario. Al combinar dos con energías distintas, el término cruzado oscila en el tiempo.
2. El nodo en $\frac L2$ existe, pero la razón es falsa. Las dos autofunciones son impares respecto del centro, no pares, y por eso se anulan ahí.
3. Suma las magnitudes de los dos momentos lineales, y le sobra un $\pi$. En cada nivel los dos sentidos son igual de probables, y el valor medio es cero.
4. Suma las energías de los dos estados. Una medida da una u otra, $\frac{2\pi^2\hbar^2}{mL^2}$ u $\frac{8\pi^2\hbar^2}{mL^2}$, así que la energía no está bien definida.

# solución
**Qué estado es.** Los estados estacionarios de la caja son $\sen\frac{n\pi x}L$, con energías $E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}$. Aquí aparecen $n=2$ y $n=4$:

$$E_2=\frac{2\pi^2\hbar^2}{mL^2},\qquad E_4=\frac{8\pi^2\hbar^2}{mL^2}$$

Las fases del enunciado son justo $e^{-iE_2t/\hbar}$ y $e^{-iE_4t/\hbar}$. Se escribe $s_2=\sen\frac{2\pi x}L$ y $s_4=\sen\frac{4\pi x}L$.

**Las magnitudes del momento lineal.** Un seno es la suma de dos ondas que viajan en sentidos opuestos:

$$\sen kx=\frac{e^{ikx}-e^{-ikx}}{2i}$$

Cada onda $e^{\pm ikx}$ tiene momento lineal $\pm\hbar k$. En el estado hay dos valores de $k$, $\frac{2\pi}L$ y $\frac{4\pi}L$. Las magnitudes son

$$p=\frac{2\pi\hbar}L\qquad\text{y}\qquad p=\frac{4\pi\hbar}L$$

Coinciden con $\sqrt{2mE_2}$ y $\sqrt{2mE_4}$, porque dentro de la caja toda la energía es cinética. Esta es la afirmación correcta.

**La densidad de probabilidad.** Al multiplicar $\Psi$ por su conjugada, el término cruzado conserva la diferencia de las fases:

$$\lvert\Psi\rvert^2=A^2s_2^2+B^2s_4^2+2AB\,s_2s_4\cos\left(\frac{6\pi^2\hbar}{mL^2}t\right)$$

Varía en el tiempo. Cada estado estacionario por separado tiene densidad fija, pero una combinación de energías distintas no.

**La energía.** Una medida puede dar $E_2$ o $E_4$. La energía no está bien definida, y $\frac{10\pi^2\hbar^2}{mL^2}$ es la suma de las dos, que no es un resultado posible.

**El nodo en el centro.** En $x=\frac L2$ los dos senos se anulan, y ahí hay un nodo. Pero la razón que da la opción es falsa: las autofunciones no son pares respecto del centro, son impares. Una función par no tiene por qué anularse en su centro de simetría.

**El valor medio del momento lineal.** Cada onda aparece junto a su opuesta con el mismo peso, y $\langle p\rangle=0$. Además, $\frac{6\pi^2\hbar}L$ es la suma de las dos magnitudes multiplicada por $\pi$, no un promedio.

**Comprobación.** $\frac{p^2}{2m}$ con $p=\frac{2\pi\hbar}L$ da $\frac{4\pi^2\hbar^2}{2mL^2}=\frac{2\pi^2\hbar^2}{mL^2}=E_2$, y con $p=\frac{4\pi\hbar}L$ da $E_4$.

**Un detalle del enunciado.** En rigor, los senos terminan en las paredes. No son ondas infinitas, y una medida del momento lineal da una distribución continua con máximos cerca de $\pm\frac{2\pi\hbar}L$ y $\pm\frac{4\pi\hbar}L$. La respuesta oficial usa la idea habitual de que cada nivel de la caja tiene $\lvert p\rvert=\hbar k_n$. Es la única opción que se sostiene, porque las demás son falsas en cualquier caso.
