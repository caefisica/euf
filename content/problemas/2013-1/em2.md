---
title: Disco que gira al apagar un campo magnético
topics: [induccion, magnetostatica]
---

# pt

Um fio carregado com densidade linear de carga elétrica $\lambda>0$ está colado (formando um anel) na borda de um disco isolante de raio $a$, que pode girar ao redor de seu eixo vertical sem atrito. O comprimento do fio é exatamente $2\pi a$. Apenas na região central do disco, até um raio $b<a$, age um campo magnético uniforme $\mathbf B_0$ vertical para cima.

![Anel de raio a com densidade de carga λ, em um plano horizontal. O campo B0, vertical para cima, existe só dentro de um círculo de raio b no centro](em2-anillo.svg)

(a) O campo magnético é agora desligado. Obtenha a expressão para o torque devido à força eletromotriz induzida no fio, em termos da variação temporal do campo magnético, $d\mathbf B/dt$. A partir deste resultado, calcule o momento angular final do disco (módulo e direção).

(b) Considerando como dado o momento de inércia $I$ do sistema disco+fio, calcule o campo magnético (módulo e direção) produzido no centro do disco pelo anel de carga na situação final acima.

# es

Un hilo cargado con densidad lineal de carga eléctrica $\lambda>0$ está pegado (formando un anillo) en el borde de un disco aislante de radio $a$, que puede girar alrededor de su eje vertical sin fricción. La longitud del hilo es exactamente $2\pi a$. Solo en la región central del disco, hasta un radio $b<a$, actúa un campo magnético uniforme $\mathbf B_0$ vertical hacia arriba.

![Anillo de radio a con densidad de carga λ, en un plano horizontal. El campo B0, vertical hacia arriba, existe solo dentro de un círculo de radio b en el centro](em2-anillo.svg)

(a) El campo magnético se apaga. Obtén la expresión del torque debido a la fuerza electromotriz inducida en el hilo, en términos de la variación temporal del campo magnético, $d\mathbf B/dt$. A partir de este resultado, calcula el momento angular final del disco (módulo y dirección).

(b) Considera dado el momento de inercia $I$ del sistema disco+hilo y calcula el campo magnético (módulo y dirección) producido en el centro del disco por el anillo de carga en la situación final anterior.

# pistas

(a) Aplica la ley de Faraday a un círculo de radio $a$. El flujo solo pasa por el círculo de radio $b$. Luego integra el torque en el tiempo.

(b) El anillo que gira es una espira con corriente $\lambda a\omega$.

# resultados

(a) Con $\hat z$ hacia arriba:

- $\boldsymbol\tau=-\pi\lambda ab^2\,\dfrac{d\mathbf B}{dt}$
- $\mathbf L=\pi\lambda ab^2\,\mathbf B_0$, hacia arriba

(b) $\mathbf B_c=\dfrac{\pi\mu_0\lambda^2ab^2}{2I}\,\mathbf B_0$, hacia arriba

# solución

(a) **Ley de Faraday.** En el círculo de radio $a$, el flujo es $\Phi=\pi b^2B$, porque fuera de $r=b$ no hay campo. Por simetría, el campo eléctrico inducido es tangencial y uniforme en el hilo:

$$E\cdot2\pi a=-\pi b^2\frac{dB}{dt}$$

$$E=-\frac{b^2}{2a}\,\frac{dB}{dt}$$

El sentido positivo de $E$ es el antihorario visto desde arriba, el que corresponde a $+\hat z$.

**Torque.** Cada tramo $dq=\lambda\,d\ell$ recibe una fuerza tangencial $E\,dq$ a una distancia $a$ del eje:

$$\tau=a\,E\,\lambda\,(2\pi a)$$

$$\boldsymbol\tau=-\pi\lambda ab^2\,\frac{d\mathbf B}{dt}$$

**Momento angular.** El disco parte del reposo y $\mathbf B$ pasa de $\mathbf B_0$ a cero:

$$\mathbf L=\int\boldsymbol\tau\,dt=-\pi\lambda ab^2(0-\mathbf B_0)$$

$$\mathbf L=\pi\lambda ab^2\,\mathbf B_0$$

Apunta hacia arriba: visto desde arriba, el disco gira en sentido antihorario. No importa cuán rápido se apague el campo.

El hilo está en $r=a$, donde nunca hubo campo magnético. Lo que lo mueve es el campo eléctrico inducido.

(b) **Velocidad angular.**

$$\omega=\frac LI=\frac{\pi\lambda ab^2B_0}I$$

**Corriente.** En una vuelta, de duración $2\pi/\omega$, pasa toda la carga $2\pi a\lambda$:

$$i=\frac{2\pi a\lambda}{2\pi/\omega}=\lambda a\omega$$

**Campo en el centro de una espira.**

$$B_c=\frac{\mu_0i}{2a}=\frac{\mu_0\lambda\omega}2$$

$$\mathbf B_c=\frac{\pi\mu_0\lambda^2ab^2}{2I}\,\mathbf B_0$$

Apunta hacia arriba, como $\mathbf B_0$. Es lo que pide la ley de Lenz: la corriente se opone a la disminución del flujo.
