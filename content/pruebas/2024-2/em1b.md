---
title: Campo fuera de un cilindro cargado
topics: [electrostatica]
paper: true
---
# pt
Um isolante cilíndrico de raio $R$, infinitamente longo, possui uma distribuição uniforme de cargas com densidade volumétrica $\nu>0$. Qual é o módulo do campo elétrico $\mathbf E$ a uma distância $\rho>R$ do eixo de simetria do cilindro?

- [x] $E=\dfrac{\nu R^2}{2\epsilon_0\rho}$
- [ ] $E=\dfrac{\nu R^2}{4\epsilon_0\rho}$
- [ ] $E=\dfrac{\nu\rho}{\epsilon_0}$
- [ ] $E=\dfrac{\nu\rho^2}{2\epsilon_0R}$
- [ ] $E=\dfrac{\nu\rho^2}{4\epsilon_0R}$

# es
Un aislante cilíndrico de radio $R$, infinitamente largo, tiene una distribución uniforme de carga con densidad volumétrica $\nu>0$. ¿Cuál es el módulo del campo eléctrico $\mathbf E$ a una distancia $\rho>R$ del eje de simetría del cilindro?

# pistas
1. Por simetría, el campo es radial y solo depende de $\rho$. ¿Qué ley conviene usar?
2. Toma una superficie gaussiana cilíndrica de radio $\rho$ y longitud $\ell$, con el mismo eje.
3. El punto está fuera del aislante. ¿Hasta qué radio hay carga dentro de la superficie?

# errores

1. Usa $4\pi\rho$ como perímetro de la superficie gaussiana. El perímetro de un círculo es $2\pi\rho$.
2. Crece con $\rho$, como el campo de adentro. Afuera la carga encerrada ya no aumenta y el campo tiene que disminuir.
3. Coincide con el valor correcto en $\rho=R$, pero después crece. Lejos del cilindro el campo tiene que disminuir como $1/\rho$.
4. Crece con $\rho$, y en la superficie vale la mitad de lo que debe, $\frac{\nu R}{2\epsilon_0}$.

# solución
El cilindro es infinito y la carga es uniforme, así que nada distingue un ángulo de otro ni una altura de otra. El campo es entonces radial, y su módulo depende solo de $\rho$. Esa simetría permite usar la ley de Gauss.

**El flujo.** Tomamos un cilindro cerrado de radio $\rho>R$ y longitud $\ell$, con el mismo eje. En las tapas el campo es paralelo a la superficie y no la atraviesa. En la pared lateral, de área $2\pi\rho\ell$, es perpendicular y constante:

$$E\,(2\pi\rho\ell)=\frac{Q_{\text{enc}}}{\epsilon_0}$$

**La carga encerrada.** Solo hay carga hasta el radio $R$, así que el volumen que cuenta es $\pi R^2\ell$:

$$Q_{\text{enc}}=\nu\,\pi R^2\ell$$

**El campo.** Despejamos $E$. Se cancelan $\pi$ y $\ell$:

$$E=\frac{\nu\,\pi R^2\ell}{2\pi\rho\ell\,\epsilon_0}=\frac{\nu R^2}{2\epsilon_0\rho}$$

**Comprobación.** La carga por unidad de longitud es $\lambda=\nu\pi R^2$. Con ella el resultado es $\lambda/2\pi\epsilon_0\rho$, el campo de un hilo recto infinito.

**Error común.** Un campo que crece con $\rho$ no puede ser correcto: lejos del cilindro el campo tiene que disminuir.
