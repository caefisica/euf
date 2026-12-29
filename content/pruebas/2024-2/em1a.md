---
title: Campo dentro de un cilindro cargado
topics: [electrostatica]
paper: true
---
# pt
Um isolante cilíndrico de raio $R$, infinitamente longo, possui uma distribuição uniforme de cargas com densidade volumétrica $\nu>0$. Qual é o módulo do campo elétrico $\mathbf E$ a uma distância $\rho< R$ do eixo de simetria do cilindro?

- [x] $E=\dfrac{\nu\rho}{2\epsilon_0}$
- [ ] $E=\dfrac{\nu\rho}{4\epsilon_0}$
- [ ] $E=\dfrac{2\nu\rho}{\epsilon_0}$
- [ ] $E=\dfrac{\nu R^2}{\epsilon_0\rho}$
- [ ] $E=\dfrac{\nu R^2}{4\epsilon_0\rho}$

# es
Un aislante cilíndrico de radio $R$, infinitamente largo, tiene una distribución uniforme de carga con densidad volumétrica $\nu>0$. ¿Cuál es el módulo del campo eléctrico $\mathbf E$ a una distancia $\rho< R$ del eje de simetría del cilindro?

# pistas
1. Por simetría, el campo es radial y solo depende de $\rho$. ¿Qué ley conviene usar?
2. Toma una superficie gaussiana cilíndrica de radio $\rho$ y longitud $\ell$, con el mismo eje.
3. El punto está dentro del aislante, así que la superficie solo encierra una parte de la carga.

# errores

1. Usa $4\pi\rho$ como perímetro de la superficie gaussiana. El perímetro de un círculo es $2\pi\rho$.
2. El 2 del perímetro $2\pi\rho$ quedó multiplicando. Al despejar $E$ pasa dividiendo.
3. Usa toda la carga del cilindro, así que el campo se hace infinito en el eje. También pierde el 2 del perímetro.
4. Usa toda la carga del cilindro. A una distancia $\rho<R$ solo cuenta la carga encerrada, $\nu\pi\rho^2\ell$, y en el eje el campo es cero.

# solución
El cilindro es infinito y la carga es uniforme, así que nada distingue un ángulo de otro ni una altura de otra. El campo es entonces radial, y su módulo depende solo de $\rho$. Esa simetría permite usar la ley de Gauss.

**El flujo.** Tomamos un cilindro cerrado de radio $\rho< R$ y longitud $\ell$, con el mismo eje. En las tapas el campo es paralelo a la superficie y no la atraviesa. En la pared lateral, de área $2\pi\rho\ell$, es perpendicular y constante:

$$E\,(2\pi\rho\ell)=\frac{Q_{\text{enc}}}{\epsilon_0}$$

**La carga encerrada.** Es la densidad por el volumen de ese cilindro:

$$Q_{\text{enc}}=\nu\,\pi\rho^2\ell$$

**El campo.** Despejamos $E$. Se cancelan $\pi$, $\ell$ y un factor $\rho$:

$$E=\frac{\nu\,\pi\rho^2\ell}{2\pi\rho\ell\,\epsilon_0}=\frac{\nu\rho}{2\epsilon_0}$$

**Comprobación.** En el eje, $\rho=0$, el campo es cero, como pide la simetría. En $\rho=R$ vale $\nu R/2\epsilon_0$, igual que el campo de afuera, $\nu R^2/2\epsilon_0\rho$, en ese punto.

**Error común.** Usar toda la carga del cilindro, $\nu\pi R^2\ell$. Eso da un campo que crece sin límite al acercarse al eje.
