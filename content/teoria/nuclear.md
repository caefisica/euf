---
notes:
  Propiedades del núcleo y energía de enlace: física-nuclear/1-propiedades-del-núcleo
  Radiactividad: física-nuclear/4-radiactividad
  Reacciones y cinemática relativista: física-nuclear/5-reacciones-nucleares
proofs:
  Cadena de decaimientos: NuclearPhysics/DecayChain
  Un fotón no crea un par en el vacío: NuclearPhysics/PairProduction
---
## Ideas

- Un núcleo pesa menos que sus protones y neutrones sueltos. La diferencia es la energía de enlace.
- El decaimiento es al azar: cada núcleo tiene la misma probabilidad por segundo, sin importar su edad.
- En toda reacción se conservan la energía, el momento, la carga, el número de nucleones y el número leptónico.

## Fórmulas

Radio y energía de enlace:

$$R\approx1{,}2\un{fm}\,A^{1/3}$$

$$B=\left[Zm_p+Nm_n-M\right]c^2$$

$B/A$ vale cerca de 8 MeV y es máxima alrededor del hierro. Por eso liberan energía la fusión de núcleos livianos y la fisión de los pesados.

Decaimiento:

$$N=N_0\,\ee^{-\lambda t},\qquad A=\lambda N$$

$$t_{1/2}=\frac{\ln2}\lambda,\qquad\tau=\frac1\lambda$$

Si hay varios modos de decaer, las $\lambda$ se suman.

Cadena $1\to2\to3$, con $N_2(0)=0$:

$$N_2=\frac{\lambda_1N_0}{\lambda_2-\lambda_1}\left(\ee^{-\lambda_1t}-\ee^{-\lambda_2t}\right)$$

Si el primero vive mucho más que el segundo, se llega al equilibrio $\lambda_1N_1=\lambda_2N_2$.

| Decaimiento | Cambio |
| --- | --- |
| $\alpha$ | $Z-2$, $A-4$ |
| $\beta^-$ | $n\to p+e^-+\bar\nu_e$ |
| $\beta^+$ | $p\to n+e^++\nu_e$ |
| Captura electrónica | $p+e^-\to n+\nu_e$ |
| $\gamma$ | no cambian $Z$ ni $A$ |

Energía liberada:

$$Q=(M_{\mathrm{inicial}}-M_{\mathrm{final}})c^2$$

En el decaimiento alfa de un núcleo en reposo, la partícula se lleva casi todo:

$$K_\alpha\approx\frac{A-4}A\,Q$$

Conviene recordar $1\un u\approx931{,}5\un{MeV}/c^2$.

## Cómo atacar un problema

1. Balancea $A$ y $Z$ a los dos lados. Eso identifica la partícula que falta.
2. Con tiempos que son múltiplos de $t_{1/2}$, divide entre dos las veces que haga falta.
3. Si un núcleo decae en dos cuerpos, los momentos son iguales y opuestos, y la energía cinética se reparte al revés que las masas.

## Cuidado

- La vida media $\tau$ no es el tiempo de semidesintegración: $t_{1/2}=0{,}693\,\tau$.
- En el decaimiento beta el electrón sale con un espectro continuo, porque comparte la energía con el neutrino.
- Con masas atómicas, en el $\beta^+$ hay que restar $2m_ec^2$ a la diferencia.
