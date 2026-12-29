---
title: Rotación de una molécula que absorbe dos fotones
topics: [moleculas]
paper: true
---
# pt
Uma molécula diatômica é composta por duas partículas pontuais idênticas de massa $m$ separadas por uma distância $d$. Suponha que a molécula está inicialmente em repouso e em seu estado fundamental. Qual é a energia **rotacional** da molécula após absorver dois fótons idênticos de frequência $f$, supondo que o momento angular é conservado no processo? (A constante de Planck é $h$, com $\hbar=\frac{h}{2\pi}$, e $c$ é a velocidade da luz no vácuo.)

- [x] $\dfrac{6\hbar^2}{md^2}$
- [ ] $\dfrac{1}{m}\left(\dfrac{hf}{c}\right)^2$
- [ ] $2\dfrac{\hbar c}{d}$
- [ ] $2hf$
- [ ] $2mc^2$

# es
Una molécula diatómica está formada por dos partículas puntuales idénticas de masa $m$ separadas por una distancia $d$. Supón que la molécula está inicialmente en reposo y en su estado fundamental. ¿Cuál es la energía **rotacional** de la molécula después de absorber dos fotones idénticos de frecuencia $f$, si el momento angular se conserva en el proceso? (La constante de Planck es $h$, con $\hbar=\frac{h}{2\pi}$, y $c$ es la velocidad de la luz en el vacío.)

# pistas
1. La energía de un rotor rígido es $L^2/(2I)$, y $L^2$ solo toma los valores $l(l+1)\hbar^2$.
2. El fotón tiene espín 1. ¿Cuánto vale $l$ después de absorber dos?
3. Las dos masas giran alrededor del centro, cada una a distancia $d/2$.

# errores

1. Es la energía de traslación de la molécula, de masa $2m$, si recibe el momento $\frac{2hf}c$ de los dos fotones. La pregunta pide la de rotación.
2. Tiene unidades de energía, pero no depende de $m$. La energía de rotación es $\frac{L^2}{2I}$, y el momento de inercia contiene la masa.
3. Es toda la energía de los dos fotones. A la rotación solo va la parte que fija el momento angular; el resto queda en otras formas.
4. Es la energía de reposo de los dos átomos. No tiene relación con la rotación.

# solución
La molécula es un rotor rígido: su energía de rotación depende del momento angular $L$ y del momento de inercia $I$. Hallamos $I$, los niveles de energía y el momento angular que entregan los fotones.

**Momento de inercia.** Las masas son iguales, así que el centro de masa está en el medio y cada una queda a $d/2$ de él:

$$I=2m\left(\frac d2\right)^2=\frac{md^2}{2}$$

**Niveles.** La energía de rotación es $L^2/2I$, y el momento angular está cuantizado, $L^2=l(l+1)\hbar^2$ con $l=0,1,2,\ldots$ Como $2I=md^2$,

$$E_l=\frac{l(l+1)\hbar^2}{2I}=\frac{l(l+1)\hbar^2}{md^2}$$

**Momento angular.** En el estado fundamental $l=0$. El fotón tiene espín 1, y por conservación del momento angular cada fotón sube $l$ en 1. Después de dos, $l=2$:

$$E_{2}=\frac{2\cdot3\,\hbar^2}{md^2}=\frac{6\hbar^2}{md^2}$$

**Un detalle del enunciado.** El segundo fotón también podría devolver la molécula a $l=0$. La respuesta oficial supone que los dos fotones aumentan el momento angular.
