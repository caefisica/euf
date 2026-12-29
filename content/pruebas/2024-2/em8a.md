---
title: Espira cuadrada en un solenoide con corriente coseno
topics: [induccion]
paper: true
---
# pt
Uma espira condutora quadrada de lado $D$ encontra-se no interior de um solenoide longo de comprimento $L$ e de secção reta circular de raio $a$ ($a\ll L$). O plano da espira é perpendicular ao eixo do solenoide. O número total de voltas do solenoide é $N$ e a corrente elétrica que nele circula é dada por $I(t)=I_0\cos\omega t$. Qual é a força eletromotriz $\varepsilon$ induzida na espira?

- [x] $\varepsilon=\dfrac{\omega\mu_0I_0ND^2}{L}\sen\omega t$
- [ ] $\varepsilon=\dfrac{\omega\mu_0I_0ND^2}{L}\cos\omega t$
- [ ] $\varepsilon=\dfrac{\mu_0I_0N^2D^2}{L^2}\sen\omega t$
- [ ] $\varepsilon=\dfrac{\mu_0I_0N(\pi a^2)}{L}\cos\omega t$
- [ ] $\varepsilon=\dfrac{\mu_0I_0N^2(\pi a^2)}{L^2}\sen\omega t$

# es
Una espira conductora cuadrada de lado $D$ está dentro de un solenoide largo de longitud $L$ y sección transversal circular de radio $a$ ($a\ll L$). El plano de la espira es perpendicular al eje del solenoide. El número total de vueltas del solenoide es $N$ y la corriente eléctrica que circula por él es $I(t)=I_0\cos\omega t$. ¿Cuál es la fuerza electromotriz $\varepsilon$ inducida en la espira?

# pistas
1. Dentro de un solenoide largo el campo es uniforme. ¿Cuánto vale si tiene $N$ vueltas en una longitud $L$?
2. El flujo que importa es el que atraviesa la espira, no el que atraviesa todo el solenoide.
3. La ley de Faraday es $\varepsilon=-\dd\Phi/\dd t$.

# errores

1. Deja el coseno de la corriente. La fuerza electromotriz sale de derivar el flujo, y el coseno pasa a seno.
2. Usa $(N/L)^2$, cuando el campo del solenoide lleva $N/L$ una sola vez. También falta la $\omega$ que sale al derivar.
3. Es el flujo a través de todo el solenoide, sin derivar. Falta la $\omega$, y el área que cuenta es la de la espira, $D^2$.
4. Usa el área del solenoide y $(N/L)^2$. Cuenta el área de la espira, $D^2$, con $N/L$ una sola vez, y falta la $\omega$.

# solución
La corriente del solenoide cambia, y con ella el flujo magnético $\Phi$ por la espira. La ley de Faraday da la fem: $\varepsilon=-\dd\Phi/\dd t$.

**El campo.** Como $a\ll L$, el campo dentro del solenoide es uniforme y paralelo al eje. La ley de Ampère da $\mu_0$ por la corriente y por las vueltas por unidad de longitud, $N/L$:

$$B(t)=\mu_0\frac NL\,I(t)$$

**El flujo.** El plano de la espira es perpendicular al eje, así que el campo la atraviesa de frente. Su área es $D^2$:

$$\Phi(t)=B\,D^2=\frac{\mu_0ND^2}{L}\,I_0\cos\omega t$$

**La fem.** Solo el coseno depende del tiempo, y su derivada es $-\omega\sen\omega t$. Ese signo se cancela con el de la ley de Faraday:

$$\varepsilon=-\frac{\dd\Phi}{\dd t}=\frac{\omega\mu_0I_0ND^2}{L}\sen\omega t$$

**Comprobación.** El flujo $\mu_0I_0ND^2/L$ se mide en webers, y un voltio es un weber por segundo. Por eso la respuesta tiene que llevar el factor $\omega$, que sale de derivar.

**Error común.** Usar el área del solenoide, $\pi a^2$. El campo llena todo el solenoide, pero solo cuenta la parte que atraviesa la espira.
