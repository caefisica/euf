---
title: Espira cuadrada en un solenoide con corriente seno
topics: [induccion]
paper: true
---
# pt
Uma espira condutora quadrada de lado $C$ encontra-se no interior de um solenoide longo de comprimento $L$ e de secção reta circular de raio $b$ ($b\ll L$). O plano da espira é perpendicular ao eixo do solenoide. O número total de voltas do solenoide é $N$ e a corrente elétrica que nele circula é dada por $I(t)=I_0\sen\omega t$. Qual é a força eletromotriz $\varepsilon$ induzida na espira?

- [x] $\varepsilon=-\dfrac{\omega\mu_0I_0NC^2}{L}\cos\omega t$
- [ ] $\varepsilon=\dfrac{\omega\mu_0I_0NC^2}{L}\sen\omega t$
- [ ] $\varepsilon=-\dfrac{\mu_0I_0N^2C^2}{L^2}\cos\omega t$
- [ ] $\varepsilon=\dfrac{\mu_0I_0N(\pi b^2)}{L}\sen\omega t$
- [ ] $\varepsilon=-\dfrac{\mu_0I_0N^2(\pi b^2)}{L^2}\cos\omega t$

# es
Una espira conductora cuadrada de lado $C$ está dentro de un solenoide largo de longitud $L$ y sección transversal circular de radio $b$ ($b\ll L$). El plano de la espira es perpendicular al eje del solenoide. El número total de vueltas del solenoide es $N$ y la corriente eléctrica que circula por él es $I(t)=I_0\sen\omega t$. ¿Cuál es la fuerza electromotriz $\varepsilon$ inducida en la espira?

# pistas
1. Dentro de un solenoide largo el campo es uniforme. ¿Cuánto vale si tiene $N$ vueltas en una longitud $L$?
2. El flujo que importa es el que atraviesa la espira, no el que atraviesa todo el solenoide.
3. La ley de Faraday es $\varepsilon=-\dd\Phi/\dd t$.

# errores

1. Deja el seno de la corriente. La fuerza electromotriz sale de derivar el flujo, y el seno pasa a coseno.
2. Usa $(N/L)^2$, cuando el campo del solenoide lleva $N/L$ una sola vez. También falta la $\omega$ que sale al derivar.
3. Es el flujo a través de todo el solenoide, sin derivar. Falta la $\omega$, y el área que cuenta es la de la espira, $C^2$.
4. Usa el área del solenoide y $(N/L)^2$. Cuenta el área de la espira, $C^2$, con $N/L$ una sola vez, y falta la $\omega$.

# solución
La corriente del solenoide cambia, y con ella el flujo magnético $\Phi$ por la espira. La ley de Faraday da la fem: $\varepsilon=-\dd\Phi/\dd t$.

**El campo.** Como $b\ll L$, el campo dentro del solenoide es uniforme y paralelo al eje. La ley de Ampère da $\mu_0$ por la corriente y por las vueltas por unidad de longitud, $N/L$:

$$B(t)=\mu_0\frac NL\,I(t)$$

**El flujo.** El plano de la espira es perpendicular al eje, así que el campo la atraviesa de frente. Su área es $C^2$:

$$\Phi(t)=B\,C^2=\frac{\mu_0NC^2}{L}\,I_0\sen\omega t$$

**La fem.** Solo el seno depende del tiempo, y su derivada es $\omega\cos\omega t$. El signo negativo de la ley de Faraday se queda:

$$\varepsilon=-\frac{\dd\Phi}{\dd t}=-\frac{\omega\mu_0I_0NC^2}{L}\cos\omega t$$

**Comprobación.** El flujo $\mu_0I_0NC^2/L$ se mide en webers, y un voltio es un weber por segundo. Por eso la respuesta tiene que llevar el factor $\omega$, que sale de derivar.

**Error común.** Usar el área del solenoide, $\pi b^2$. El campo llena todo el solenoide, pero solo cuenta la parte que atraviesa la espira.
