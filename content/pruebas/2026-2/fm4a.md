---
title: Velocidad relativista al llegar al fondo de un potencial
topics: [relatividad]
paper: true
---
# pt
Em um determinado referencial inercial, uma partícula relativística está sujeita a se mover em uma dimensão sob o potencial $V(x)=V_0\left|\dfrac xa\right|^\alpha$, onde $V_0$, $a$ e $\alpha$ são constantes reais positivas. Sendo $m$ a massa de repouso da partícula e assumindo que ela se encontra inicialmente em repouso em $x=a$, qual é o módulo da velocidade da partícula quando ela passa pela origem?

- [x] $c\sqrt{1-\dfrac{1}{\left(1+\frac{V_0}{mc^2}\right)^2}}$
- [ ] $c\sqrt{1-\dfrac{1}{\left(1+\frac{V_0}{mc^2}\right)^\alpha}}$
- [ ] $c\sqrt{1-\dfrac{1}{\left(1+\frac{V_0}{mc^2}\right)^{\alpha+1}}}$
- [ ] $c\sqrt{1-\dfrac{1}{\left[1+\left(\frac{V_0}{mc^2}\right)^\alpha\right]^2}}$
- [ ] $c\sqrt{1-\dfrac{1}{\left[1+\left(\frac{V_0}{mc^2}\right)^2\right]^\alpha}}$

# es
En cierto marco inercial, una partícula relativista se mueve en una dimensión bajo el potencial $V(x)=V_0\left|\dfrac xa\right|^\alpha$, donde $V_0$, $a$ y $\alpha$ son constantes reales positivas. Si $m$ es la masa en reposo de la partícula y al inicio está en reposo en $x=a$, ¿cuál es el módulo de su velocidad cuando pasa por el origen?

# pistas
1. El potencial no depende del tiempo: la energía total se conserva.
2. La energía de una partícula relativista en un potencial es $\gamma mc^2+V(x)$.
3. ¿Cuánto vale $V$ en $x=a$ y en $x=0$? ¿Importa $\alpha$ en esos dos puntos?

# errores
1. Pone $\alpha$ en el exponente. En $x=a$ el potencial vale $V_0$ para cualquier $\alpha$, y en el origen vale cero: $\alpha$ no puede aparecer.
2. También depende de $\alpha$. El camino entre los dos puntos no importa, solo la diferencia de energía potencial, que es $V_0$.
3. Eleva $V_0/(mc^2)$ a $\alpha$. La potencia afecta a $|x/a|$, que vale 1 en el punto de partida, no a $V_0$.
4. El 2 es el del factor de Lorentz, pero está en el lugar equivocado, y $\alpha$ no debe aparecer.

# solución
El potencial no depende del tiempo, así que se conserva la energía total, que incluye la energía en reposo:

$$E=\gamma mc^2+V(x),\qquad\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$$

**Punto de partida.** En $x=a$ la partícula está en reposo, $\gamma=1$, y el potencial vale $V_0\cdot1^\alpha=V_0$:

$$E=mc^2+V_0$$

**Origen.** En $x=0$ el potencial es cero:

$$E=\gamma mc^2$$

**Factor de Lorentz.** Igualamos y dividimos entre $mc^2$:

$$\gamma=1+\frac{V_0}{mc^2}$$

**Velocidad.** De la definición de $\gamma$, $1-v^2/c^2=1/\gamma^2$. Despejamos $v$:

$$v=c\sqrt{1-\frac{1}{\gamma^2}}=c\sqrt{1-\frac{1}{\left(1+\frac{V_0}{mc^2}\right)^2}}$$

**Comprobación.** Si $V_0\ll mc^2$, $1/\gamma^2\approx1-2V_0/(mc^2)$ y $v\approx\sqrt{2V_0/m}$, el resultado clásico. Si $V_0\gg mc^2$, $v$ se acerca a $c$ sin superarla.
