---
title: Espira en un solenoide con corriente coseno
topics: [induccion, magnetostatica]
paper: false
---
# pt
Um solenoide longo de $n$ voltas por unidade de comprimento conduz uma corrente $i=i_0\cos(\omega t)$. No seu interior, introduzimos uma espira circular de área $A$, cujo eixo está na mesma direção do eixo do solenoide. Qual é a força eletromotriz $\mathcal E$ induzida na espira?

- [x] $\mathcal E=A\omega\mu_0i_0n\sen(\omega t)$
- [ ] $\mathcal E=A\omega\mu_0i_0n\cos(\omega t)$
- [ ] $\mathcal E=-A\omega\mu_0i_0n\sen^2(\omega t)$
- [ ] $\mathcal E=-A\omega\mu_0i_0n^2\cos(\omega t)$
- [ ] $\mathcal E=A\omega\mu_0i_0n\cos^2(\omega t)$

# es
Un solenoide largo de $n$ vueltas por unidad de longitud conduce una corriente $i=i_0\cos(\omega t)$. En su interior ponemos una espira circular de área $A$, cuyo eje tiene la misma dirección que el eje del solenoide. ¿Cuál es la fuerza electromotriz $\mathcal E$ inducida en la espira?

# pistas
1. El campo dentro de un solenoide largo es uniforme y vale $\mu_0ni$.
2. El campo es paralelo al eje de la espira. ¿Cuánto vale entonces el flujo?
3. La ley de Faraday es $\mathcal E=-\dfrac{\dd\Phi}{\dd t}$. Cuida el signo al derivar el coseno.

# solución
El campo dentro del solenoide es uniforme y paralelo al eje de la espira:

$$B=\mu_0ni=\mu_0ni_0\cos(\omega t)$$

El flujo es $\Phi=BA$. Por la ley de Faraday,

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=-\mu_0ni_0A\,\frac{\dd}{\dd t}\cos(\omega t)$$

$$\mathcal E=A\omega\mu_0i_0n\sen(\omega t)$$

**Comprobación.** En $t=0$ la corriente está en su máximo y por un instante no cambia. La fem debe ser cero ahí, y $\sen0=0$. Justo después la corriente baja y la fem es positiva: por la ley de Lenz, trata de mantener el flujo.

**Error común.** Dejar el coseno supone que la fem sigue a la corriente. La fem sigue a la rapidez con que cambia la corriente.
