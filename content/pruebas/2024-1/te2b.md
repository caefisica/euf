---
title: Una bola de hierro que se calienta al rebotar
topics: [procesos]
paper: false
---
# pt
Uma bola de ferro cai de uma altura $h$, a partir do repouso, sobre uma superfície de concreto. Após o primeiro impacto, a bola é lançada de volta a uma altura de $\frac{h}{3}$. Suponha que toda a energia mecânica perdida após o primeiro impacto com o chão seja transformada em energia interna da bola. Dado o calor específico do ferro $c_F$ e a aceleração gravitacional local $g$, determine o aumento de temperatura da bola após a primeira colisão.

- [x] $\Delta T=\dfrac{2gh}{3c_F}$
- [ ] $\Delta T=\dfrac{gh}{2c_F}$
- [ ] $\Delta T=\dfrac{gh}{2c_F}$
- [ ] $\Delta T=\dfrac{3c_F}{2gh}$
- [ ] $\Delta T=\dfrac{gh}{c_F}$

# es
Una bola de hierro cae desde una altura $h$, a partir del reposo, sobre una superficie de concreto. Después del primer impacto, la bola rebota hasta una altura de $\frac{h}{3}$. Supón que toda la energía mecánica perdida en el primer impacto con el piso se transforma en energía interna de la bola. Dados el calor específico del hierro $c_F$ y la aceleración de la gravedad local $g$, determina el aumento de temperatura de la bola después del primer choque.

# pistas
1. Compara la energía mecánica al inicio y en el punto más alto del rebote. En los dos casos la bola está en reposo.
2. La energía perdida calienta la bola: $\Delta E=mc_F\,\Delta T$. ¿Importa la masa?

# errores

1. Corresponde a perder la mitad de la energía, con un rebote hasta $h/2$. Aquí se pierden dos tercios.
2. La prueba imprimió dos veces esta alternativa. Corresponde a un rebote hasta $h/2$, no hasta $h/3$.
3. Está invertida y no tiene unidades de temperatura. Además, la bola se calentaría menos al caer de más alto.
4. Convierte en calor toda la energía inicial, $mgh$. La bola rebota y conserva un tercio.

# solución
La energía total se conserva: la mecánica que se pierde en el choque aparece como energía interna de la bola. Sea $m$ la masa de la bola, y midamos la altura desde el piso.

**Energía mecánica antes del choque.** La bola parte del reposo en la altura $h$, así que no tiene energía cinética:

$$E_1=mgh$$

Durante la caída esa energía no cambia, solo pasa de potencial a cinética.

**Energía mecánica después del choque.** En el punto más alto del rebote la bola se detiene un instante, y toda su energía es potencial:

$$E_2=mg\frac h3$$

**Energía perdida.**

$$\Delta E=E_1-E_2=mgh-mg\frac{h}{3}=\frac{2mgh}{3}$$

**Calentamiento.** Según el enunciado, toda esa energía queda en la bola. Para subir su temperatura en $\Delta T$ hace falta la energía $mc_F\,\Delta T$:

$$mc_F\,\Delta T=\frac{2mgh}{3}$$

Se divide entre $mc_F$, y la masa se cancela:

$$\Delta T=\frac{2gh}{3c_F}$$

**Comprobación.** $c_F$ tiene unidades de $\un{J/(kg\,K)}$ y $gh$ de $\un{J/kg}$: el cociente $gh/c_F$ da kelvin, y el cociente invertido no. Además, el resultado es menor que $gh/c_F$, el valor de una bola que no rebota.

**Error común.** Usar la energía que la bola conserva, $mgh/3$, en lugar de la que pierde, $2mgh/3$.

**Un detalle del enunciado.** La prueba imprimió dos veces la alternativa $gh/(2c_F)$. Las dos son incorrectas, así que la respuesta no cambia.
