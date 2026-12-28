---
notes:
  Radiación de cuerpo negro: física-moderna/2-cuerpo-negro
  Efecto fotoeléctrico: física-moderna/3-efecto-fotoeléctrico
  Efecto Compton: física-moderna/4-efecto-compton
  Fotones y fonones: física-estadística/11-fotones-y-fonones
proofs:
  Efecto Compton: ModernPhysics/ComptonScattering
  Ley de Wien: ModernPhysics/WienDisplacement
---
## Ideas

- La luz intercambia energía en paquetes de $hf$. En el efecto fotoeléctrico, la frecuencia decide si salen electrones y la intensidad decide cuántos.
- Un cuerpo negro emite un espectro que solo depende de su temperatura. La física clásica predecía una energía infinita a frecuencias altas.
- Toda partícula tiene una longitud de onda asociada a su momento.

## Fórmulas

$$E=hf=\frac{hc}\lambda,\qquad p=\frac h\lambda$$

Conviene recordar $hc\approx1240\un{eV\,nm}$.

Efecto fotoeléctrico, con función trabajo $\phi$ y potencial de frenado $V_0$:

$$K_{\max}=eV_0=hf-\phi$$

Compton, para un fotón que se desvía un ángulo $\theta$:

$$\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta)$$

La longitud de Compton del electrón es $h/m_ec\approx0{,}0024\un{nm}$.

Cuerpo negro:

$$u(f)=\frac{8\pi hf^3}{c^3}\frac1{\ee^{hf/\kB T}-1}$$

$$I=\sigma T^4,\qquad\lambda_{\max}T=b$$

con $b\approx2{,}9\times10^{-3}\un{m\,K}$. La energía por volumen es $u=4\sigma T^4/c$ y la presión de la radiación es $u/3$.

A frecuencias bajas, Planck se vuelve la ley de Rayleigh-Jeans, $u=8\pi f^2\kB T/c^3$. A frecuencias altas, la de Wien, que decae como $\ee^{-hf/\kB T}$.

De Broglie y Bragg:

$$\lambda=\frac hp,\qquad2d\sen\theta=n\lambda$$

Para un electrón lento acelerado por $V$, $\lambda=h/\sqrt{2m_eeV}$.

Un fotón puede crear un par electrón positrón si $hf\ge2m_ec^2\approx1{,}02\un{MeV}$, y necesita un núcleo cerca que tome parte del momento.

## Cómo atacar un problema

1. Pasa todo a eV y nm con $hc=1240\un{eV\,nm}$.
2. En la gráfica de $V_0$ contra $f$, la pendiente es $h/e$ para cualquier metal. El corte con el eje $f$ es $\phi/h$.
3. En Compton, conserva energía y momento con el electrón relativista.
4. Con cuerpos negros compara potencias: $P\propto R^2T^4$ para una estrella de radio $R$.

## Cuidado

- Duplicar la intensidad duplica la corriente, pero no cambia $K_{\max}$.
- El máximo de $u(f)$ y el máximo de $u(\lambda)$ no corresponden a la misma luz: $f_{\max}\neq c/\lambda_{\max}$.
- El cambio de longitud de onda en Compton no depende de la longitud inicial ni del material.
