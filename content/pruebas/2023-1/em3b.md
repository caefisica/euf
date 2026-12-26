---
title: Espira en un solenoide con corriente seno
topics: [induccion, magnetostatica]
paper: false
---
# pt
Um solenoide longo de $n$ voltas por unidade de comprimento conduz uma corrente $i=i_0\sen(\omega t)$. No seu interior, introduzimos uma espira circular de área $A$, cujo eixo está na mesma direção do eixo do solenoide. Qual é a força eletromotriz $\mathcal E$ induzida na espira?

- [x] $\mathcal E=-A\omega\mu_0i_0n\cos(\omega t)$
- [ ] $\mathcal E=A\omega\mu_0i_0n\sen(\omega t)$
- [ ] $\mathcal E=A\omega\mu_0i_0n\sen^2(\omega t)$
- [ ] $\mathcal E=-A\omega\mu_0i_0n^2\cos(\omega t)$
- [ ] $\mathcal E=-A\omega\mu_0i_0n\cos^2(\omega t)$

# es
Un solenoide largo de $n$ vueltas por unidad de longitud conduce una corriente $i=i_0\sen(\omega t)$. En su interior ponemos una espira circular de área $A$, cuyo eje tiene la misma dirección que el eje del solenoide. ¿Cuál es la fuerza electromotriz $\mathcal E$ inducida en la espira?

# pistas
1. ¿Cuántas veces entra $n$ en el campo de un solenoide largo?
2. El flujo por la espira es el campo por el área $A$. Solo la corriente depende del tiempo.
3. Deriva el flujo y no olvides el signo de la ley de Faraday.

# solución
Dentro del solenoide $B=\mu_0ni$, uniforme y paralelo al eje de la espira. El flujo es

$$\Phi=\mu_0nA\,i_0\sen(\omega t)$$

y la ley de Faraday da

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=-A\omega\mu_0i_0n\cos(\omega t)$$

**Comprobación.** En $t=0$ la corriente es cero, pero crece con su máxima rapidez. La fem tiene ahí su mayor módulo, y es negativa porque se opone al aumento del flujo.

**Error común.** Escribir $n^2$. Ese factor aparece en la autoinductancia del solenoide, porque ahí el flujo pasa por sus propias vueltas. Aquí la espira tiene una sola vuelta.
