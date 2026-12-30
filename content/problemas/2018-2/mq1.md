---
title: Una partícula en una caja rectangular
topics: [potenciales-1d, evolucion, formalismo]
---

# pt

Considere o problema quântico de uma partícula de massa $m$ que se movimenta no plano $xy$ dentro de uma caixa bidimensional retangular, de forma que suas coordenadas $x$ e $y$ estão limitadas aos intervalos $0\le x\le a$ e $0\le y\le b$ (o potencial é nulo dentro da caixa e infinito fora).

(a) Escreva a equação de Schrödinger independente do tempo para a função de onda da partícula.

(b) Encontre as autofunções e autovalores de energia. Para isso, escreva a solução na forma $\Psi_{n_xn_y}(x,y)=\psi_{n_x}(x)\,\phi_{n_y}(y)$, sendo $n_x$ e $n_y$ números quânticos pertencentes aos números naturais não nulos $\mathbb N^*$ $(n_x,n_y=1,2,3\ldots)$. Normalize as autofunções $\Psi_{n_xn_y}(x,y)$.

(c) Suponha agora que no instante $t=0$ a partícula encontra-se no estado dado por $\Phi(x,y)=C\Psi_{11}(x,y)+D\Psi_{12}(x,y)$, onde $C$ e $D$ são constantes reais. Que resultados poderiam ser obtidos em uma medida da energia da partícula nesse instante e quais as suas probabilidades?

(d) O estado descrito pela função de onda do item (c) é um estado estacionário? Em caso negativo, encontre a função de onda $\Phi(x,y,t)$ para um instante $t>0$ qualquer.

# es

Considera el problema cuántico de una partícula de masa $m$ que se mueve en el plano $xy$ dentro de una caja rectangular bidimensional: sus coordenadas $x$ y $y$ están limitadas a los intervalos $0\le x\le a$ y $0\le y\le b$ (el potencial es nulo dentro de la caja e infinito fuera).

(a) Escribe la ecuación de Schrödinger independiente del tiempo para la función de onda de la partícula.

(b) Halla las autofunciones y los autovalores de la energía. Para eso, escribe la solución en la forma $\Psi_{n_xn_y}(x,y)=\psi_{n_x}(x)\,\phi_{n_y}(y)$, donde los números cuánticos $n_x$ y $n_y$ son naturales no nulos, $\mathbb N^*$ $(n_x,n_y=1,2,3\ldots)$. Normaliza las autofunciones $\Psi_{n_xn_y}(x,y)$.

(c) Ahora supón que en el instante $t=0$ la partícula está en el estado $\Phi(x,y)=C\Psi_{11}(x,y)+D\Psi_{12}(x,y)$, donde $C$ y $D$ son constantes reales. ¿Qué resultados se podrían obtener al medir la energía de la partícula en ese instante, y con qué probabilidades?

(d) ¿El estado de la parte (c) es estacionario? Si no lo es, halla la función de onda $\Phi(x,y,t)$ para un instante $t>0$ cualquiera.

# pistas

(a) Dentro de la caja solo hay energía cinética, en las dos direcciones. ¿Cuánto vale $\Psi$ en las paredes?

(b) Divide la ecuación entre $\psi\phi$: queda una función de $x$ más una función de $y$ igual a una constante.

(c) La probabilidad de cada energía es el cuadrado de su coeficiente, si el estado está normalizado.

(d) Cada autofunción evoluciona con su propia fase $e^{-iEt/\hbar}$. ¿Se puede sacar una fase común?

# resultados

(a) $-\dfrac{\hbar^2}{2m}\left(\dfrac{\partial^2\Psi}{\partial x^2}+\dfrac{\partial^2\Psi}{\partial y^2}\right)=E\Psi$ dentro de la caja, con $\Psi=0$ en las paredes y fuera.

(b) Para $n_x,n_y=1,2,3\ldots$:

$$\Psi_{n_xn_y}=\frac2{\sqrt{ab}}\sin\frac{n_x\pi x}a\,\sin\frac{n_y\pi y}b$$

$$E_{n_xn_y}=\frac{\pi^2\hbar^2}{2m}\left(\frac{n_x^2}{a^2}+\frac{n_y^2}{b^2}\right)$$

(c) $E_{11}=\dfrac{\pi^2\hbar^2}{2m}\left(\dfrac1{a^2}+\dfrac1{b^2}\right)$, con probabilidad $\dfrac{C^2}{C^2+D^2}$.

$E_{12}=\dfrac{\pi^2\hbar^2}{2m}\left(\dfrac1{a^2}+\dfrac4{b^2}\right)$, con probabilidad $\dfrac{D^2}{C^2+D^2}$.

Si el estado está normalizado, $C^2+D^2=1$.

(d) No es estacionario, si $C$ y $D$ no son nulos.

$$\begin{aligned}\Phi(x,y,t)={}&C\Psi_{11}\,e^{-iE_{11}t/\hbar}\\&+D\Psi_{12}\,e^{-iE_{12}t/\hbar}\end{aligned}$$

# solución

(a) Dentro de la caja $V=0$ y el hamiltoniano es solo la energía cinética:

$$-\frac{\hbar^2}{2m}\left(\frac{\partial^2\Psi}{\partial x^2}+\frac{\partial^2\Psi}{\partial y^2}\right)=E\Psi$$

Fuera el potencial es infinito y $\Psi=0$. Como $\Psi$ es continua, también se anula en las paredes: $x=0$, $x=a$, $y=0$ y $y=b$.

(b) **Separación.** Sustituimos $\Psi=\psi(x)\phi(y)$ y dividimos entre $\psi\phi$:

$$-\frac{\hbar^2}{2m}\frac{\psi''}\psi-\frac{\hbar^2}{2m}\frac{\phi''}\phi=E$$

El primer término depende solo de $x$ y el segundo solo de $y$. Su suma es constante, así que cada uno es constante: $E_x$ y $E_y$, con $E=E_x+E_y$.

**Dirección x.** Con $k^2=2mE_x/\hbar^2$, la ecuación es $\psi''=-k^2\psi$:

$$\psi=A\sin kx+B\cos kx$$

De $\psi(0)=0$ sale $B=0$. De $\psi(a)=0$ sale $ka=n_x\pi$, con $n_x=1,2,3\ldots$:

$$E_x=\frac{\hbar^2k^2}{2m}=\frac{\pi^2\hbar^2n_x^2}{2ma^2}$$

**Normalización.**

$$A^2\int_0^a\sin^2\frac{n_x\pi x}a\,dx=A^2\,\frac a2=1$$

$$A=\sqrt{\frac2a}$$

**Dirección y.** Es el mismo problema con $b$ en lugar de $a$. Juntamos los dos factores:

$$\Psi_{n_xn_y}=\frac2{\sqrt{ab}}\sin\frac{n_x\pi x}a\,\sin\frac{n_y\pi y}b$$

$$E_{n_xn_y}=\frac{\pi^2\hbar^2}{2m}\left(\frac{n_x^2}{a^2}+\frac{n_y^2}{b^2}\right)$$

(c) Una medida de la energía solo puede dar los autovalores presentes en el estado, $E_{11}$ y $E_{12}$:

$$E_{11}=\frac{\pi^2\hbar^2}{2m}\left(\frac1{a^2}+\frac1{b^2}\right)$$

$$E_{12}=\frac{\pi^2\hbar^2}{2m}\left(\frac1{a^2}+\frac4{b^2}\right)$$

Las autofunciones son ortonormales, así que la norma de $\Phi$ es $C^2+D^2$ y las probabilidades son

$$P(E_{11})=\frac{C^2}{C^2+D^2}$$

$$P(E_{12})=\frac{D^2}{C^2+D^2}$$

Con el estado normalizado, $C^2+D^2=1$ y quedan $C^2$ y $D^2$.

(d) **No es estacionario.** Mezcla dos energías distintas, así que no es autofunción del hamiltoniano.

**Evolución.** Cada autofunción adquiere su propia fase:

$$\begin{aligned}\Phi(x,y,t)={}&C\Psi_{11}\,e^{-iE_{11}t/\hbar}\\&+D\Psi_{12}\,e^{-iE_{12}t/\hbar}\end{aligned}$$

**La densidad cambia con el tiempo.** Al calcular $|\Phi|^2$, las fases no se cancelan en el término cruzado:

$$|\Phi|^2=C^2\Psi_{11}^2+D^2\Psi_{12}^2\allowbreak+2CD\,\Psi_{11}\Psi_{12}\cos\omega t$$

$$\omega=\frac{E_{12}-E_{11}}\hbar=\frac{3\pi^2\hbar}{2mb^2}$$
