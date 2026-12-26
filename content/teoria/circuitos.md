---
notes:
  Carga eléctrica: electromagnetismo/2-carga-eléctrica
---
## Ideas

- Las leyes de Kirchhoff son la conservación de la carga en cada nodo y de la energía en cada malla.
- Un capacitor no cambia su voltaje de golpe. Una bobina no cambia su corriente de golpe.
- En corriente alterna las mismas leyes valen con números complejos, las impedancias.

## Fórmulas

$$V=RI,\qquad P=VI=RI^2$$

$$\vec J=\sigma\vec E,\qquad R=\frac{\ell}{\sigma A}$$

Resistencias: en serie se suman, en paralelo se suman sus inversos. Los capacitores van al revés.

Batería real con resistencia interna $r$: entrega $V=\mathcal E-rI$. La potencia en la carga es máxima cuando $R=r$ y vale $\mathcal E^2/4r$.

Voltaje en cada elemento:

$$V_C=\frac QC,\qquad V_L=L\frac{\dd I}{\dd t}$$

$$U_C=\frac12CV^2,\qquad U_L=\frac12LI^2$$

Transitorios: toda cantidad va de su valor inicial al final como

$$x(t)=x_\infty+(x_0-x_\infty)\,\ee^{-t/\tau}$$

con $\tau=RC$ o $\tau=L/R$.

Circuito LC y RLC en serie:

$$\omega_0=\frac1{\sqrt{LC}},\qquad\gamma=\frac R{2L}$$

Impedancias, con la convención $\ee^{i\omega t}$:

$$Z_R=R,\qquad Z_L=i\omega L,\qquad Z_C=\frac1{i\omega C}$$

RLC en serie:

$$|Z|=\sqrt{R^2+\left(\omega L-\frac1{\omega C}\right)^2}$$

$$\mean P=\frac12V_0I_0\cos\varphi$$

En resonancia, $\omega=\omega_0$, $|Z|=R$ y la corriente es máxima.

## Cómo atacar un problema

1. Para el instante inicial, reemplaza cada capacitor descargado por un cable y cada bobina sin corriente por un corte.
2. Para el estado final con corriente continua, al revés: el capacitor es un corte y la bobina un cable.
3. Para hallar $\tau$, apaga las fuentes y busca la resistencia que ve el capacitor o la bobina.
4. Busca simetrías: dos nodos al mismo potencial se pueden unir o separar sin cambiar nada.

## Cuidado

- Al cargar un capacitor con una batería fija, la mitad de la energía se pierde en la resistencia, sea cual sea $R$.
- El voltaje eficaz es la amplitud dividida entre $\sqrt2$.
- En un capacitor la corriente se adelanta al voltaje $90°$. En una bobina se atrasa.
