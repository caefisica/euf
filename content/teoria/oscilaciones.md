---
notes:
  Movimiento en una dimensión: mecánica-analítica/5-movimiento-en-una-dimensión
---
## Ideas

- Cerca de un mínimo de la energía potencial, casi todo sistema es un oscilador armónico. Basta encontrar su constante efectiva y su masa efectiva.
- El amortiguamiento baja la frecuencia y hace decaer la amplitud.
- Una fuerza externa periódica termina imponiendo su propia frecuencia. La respuesta es grande cuando esa frecuencia está cerca de la natural.

## Fórmulas

Oscilador simple:

$$\ddot x+\omega_0^2x=0,\qquad\omega_0=\sqrt{\frac{k}{m}}$$

$$x=A\cos(\omega_0t+\varphi)$$

$$E=\frac12kA^2$$

En promedio, la mitad de la energía es cinética y la mitad potencial.

Oscilaciones pequeñas alrededor de un mínimo $x_0$:

$$\omega_0=\sqrt{\frac{U''(x_0)}{m}}$$

Péndulo simple y péndulo físico, con $d$ la distancia del pivote al centro de masa:

$$\omega_0=\sqrt{\frac{g}{\ell}},\qquad\omega_0=\sqrt{\frac{mgd}{I}}$$

Resortes: en paralelo se suman las constantes, en serie se suman sus inversos.

Con amortiguamiento $-b\dot x$ y $\gamma=b/2m$:

$$\ddot x+2\gamma\dot x+\omega_0^2x=0$$

- Si $\gamma<\omega_0$, oscila con $\omega=\sqrt{\omega_0^2-\gamma^2}$ y su amplitud decae como $\ee^{-\gamma t}$.
- Si $\gamma=\omega_0$, vuelve al equilibrio lo más rápido posible, sin oscilar.
- Si $\gamma>\omega_0$, vuelve sin oscilar y más despacio.

Con una fuerza $F_0\cos\omega t$, después del transitorio:

$$A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}$$

El máximo de la amplitud está en $\omega^2=\omega_0^2-2\gamma^2$. El factor de calidad es $Q=\omega_0/2\gamma$.

## Cómo atacar un problema

1. Escribe la energía con una sola coordenada: $E=\frac12M\dot q^2+\frac12Kq^2$. Entonces $\omega=\sqrt{K/M}$, aunque haya poleas o cuerpos que ruedan.
2. Si hay gravedad y un resorte vertical, mide desde el equilibrio. La gravedad solo mueve ese punto y no cambia $\omega$.
3. Usa $\sen\theta\approx\theta$ y $\cos\theta\approx1-\theta^2/2$. En la energía hace falta el término cuadrático del coseno.

## Cuidado

- La energía decae como $\ee^{-2\gamma t}$, el doble de rápido que la amplitud.
- Al cortar un resorte por la mitad, cada mitad tiene constante $2k$.
- La fase entre la fuerza y el movimiento vale $90°$ cuando $\omega=\omega_0$, con cualquier amortiguamiento.
