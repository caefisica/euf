---
title: Ángulo girado hasta que un bloque desliza sobre un disco que acelera
topics: [newton]
paper: true
---
# pt
Um disco de raio $R$ pode girar em torno de um eixo vertical que passa por seu centro. Um pequeno bloco de massa $m$ é colocado sobre o disco, junto à sua borda, a uma distância $R$ do eixo de rotação. Inicialmente, o disco e o bloco estão em repouso. A partir de certo instante, o disco passa a girar com aceleração angular constante $\alpha$, conforme ilustrado na figura.

![Disco horizontal de raio R que gira em torno de um eixo vertical com aceleração angular alfa. Um pequeno bloco de massa m está sobre o disco, junto à borda.](mc5a-disco.svg)

Devido ao atrito estático entre o bloco e o disco, caracterizado pelo coeficiente $\mu_e$, o bloco inicialmente permanece em repouso em relação ao disco, girando junto com ele, com a mesma aceleração angular. Quando a velocidade angular atinge um valor crítico, o atrito estático não é mais suficiente para manter esse movimento e o bloco começa a deslizar sobre o disco. Determine o deslocamento angular $\Delta\theta$ realizado pelo disco desde o início do movimento até o instante em que o bloco começa a deslizar. Considere que $\alpha<\mu_eg/R$, onde $g$ é a aceleração da gravidade.

- [x] $\Delta\theta=\dfrac12\sqrt{\left(\dfrac{\mu_eg}{\alpha R}\right)^2-1}$
- [ ] $\Delta\theta=\dfrac{\mu_eg}{2\alpha R}$
- [ ] $\Delta\theta=\dfrac12\sqrt{\left(\dfrac{\mu_eg}{\alpha R}\right)^2+1}$
- [ ] $\Delta\theta=\dfrac12\left(\dfrac{\mu_eg}{\alpha R}-1\right)$
- [ ] $\Delta\theta=\dfrac12\left(\dfrac{\mu_eg}{\alpha R}+1\right)$

# es
Un disco de radio $R$ puede girar alrededor de un eje vertical que pasa por su centro. Un bloque pequeño de masa $m$ se coloca sobre el disco, junto al borde, a una distancia $R$ del eje de rotación. Al inicio, el disco y el bloque están en reposo. A partir de cierto instante, el disco gira con aceleración angular constante $\alpha$, como muestra la figura.

![Disco horizontal de radio R que gira alrededor de un eje vertical con aceleración angular alfa. Un bloque pequeño de masa m está sobre el disco, junto al borde.](mc5a-disco.svg)

Debido al rozamiento estático entre el bloque y el disco, caracterizado por el coeficiente $\mu_e$, el bloque permanece al inicio en reposo respecto al disco y gira junto con él, con la misma aceleración angular. Cuando la velocidad angular alcanza un valor crítico, el rozamiento estático ya no basta para mantener ese movimiento y el bloque empieza a deslizar sobre el disco. Determina el desplazamiento angular $\Delta\theta$ del disco desde el inicio del movimiento hasta el instante en que el bloque empieza a deslizar. Considera que $\alpha<\mu_eg/R$, donde $g$ es la aceleración de la gravedad.

# pistas
1. El rozamiento es la única fuerza horizontal sobre el bloque: da toda su aceleración.
2. Como el disco acelera, la aceleración del bloque tiene dos componentes perpendiculares, una centrípeta y otra tangencial.
3. Con $\alpha$ constante y partiendo del reposo, $\omega^2=2\alpha\,\Delta\theta$.

# errores
1. Olvida la aceleración tangencial $\alpha R$ e iguala solo la centrípeta con $\mu_eg$. El rozamiento también tiene que acelerar el bloque a lo largo de la circunferencia.
2. Cambia un signo al despejar la aceleración centrípeta: del cuadrado de $\mu_eg$ hay que restar el de $\alpha R$, no sumarlo.
3. Suma las dos componentes como números. Son perpendiculares, así que se suman sus cuadrados.
4. Suma los módulos y además se equivoca de signo. Con $\alpha R=\mu_eg$ el bloque desliza desde el inicio y $\Delta\theta$ tiene que ser cero, y esta expresión da 1.

# solución
Mientras el bloque no desliza, se mueve en un círculo de radio $R$ con la velocidad angular $\omega$ del disco. La única fuerza horizontal es el rozamiento estático, que da toda la aceleración.

**Aceleración del bloque.** Tiene dos componentes perpendiculares:

$$a_t=\alpha R,\qquad a_c=\omega^2R$$

Su módulo es

$$a=\sqrt{(\alpha R)^2+(\omega^2R)^2}$$

**Condición para deslizar.** El disco es horizontal, así que la normal vale $mg$ y el rozamiento estático llega como máximo a $\mu_emg$. El bloque empieza a deslizar cuando $ma=\mu_emg$. Elevamos al cuadrado y dividimos entre $m^2$:

$$(\alpha R)^2+(\omega^2R)^2=(\mu_eg)^2$$

**Relación con el ángulo.** La aceleración angular es constante y el disco parte del reposo:

$$\omega^2=2\alpha\,\Delta\theta$$

La reemplazamos en la condición:

$$(\alpha R)^2+4(\Delta\theta)^2(\alpha R)^2=(\mu_eg)^2$$

**Despeje.** Dividimos entre $(\alpha R)^2$:

$$1+4(\Delta\theta)^2=\left(\frac{\mu_eg}{\alpha R}\right)^2$$

Restamos 1, dividimos entre 4 y sacamos la raíz positiva:

$$\Delta\theta=\frac12\sqrt{\left(\frac{\mu_eg}{\alpha R}\right)^2-1}$$

**Comprobación.** Si $\alpha R=\mu_eg$, la aceleración tangencial ya usa todo el rozamiento y el bloque desliza al empezar: $\Delta\theta=0$. Por eso el enunciado pide $\alpha<\mu_eg/R$.
