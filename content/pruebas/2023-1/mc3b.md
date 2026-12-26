---
title: Un resorte separa dos cuerpos y uno choca
topics: [muchas-particulas, newton]
paper: false
---
# pt
Um corpo de massa $3m$ e um corpo de massa $2m$ estão ligados através de um barbante que mantém uma mola de massa desprezível comprimida entre os corpos. O sistema está em repouso sobre uma mesa cujo atrito também é desprezível. Em um dado instante, o barbante é cortado e o corpo de massa $3m$ adquire uma velocidade $v$. O corpo de massa $2m$, com a velocidade adquirida após se desprender, colide frontalmente com uma parede, de forma totalmente inelástica. Após uma análise, concluiu-se que a força de interação desse corpo com a parede, em função do tempo, aproxima-se muito bem por uma função triangular parametrizada da forma

$$F(t)=\begin{cases}\dfrac t\tau F_{\max}, & \text{se }\ 0\le t\le\tau,\\[6pt] \left(2-\dfrac t\tau\right)F_{\max}, & \text{se }\ \tau<t\le2\tau,\\[6pt] 0, & \text{se }\ t>2\tau,\end{cases}$$

em que $t=0$ corresponde ao exato instante em que a massa toca a parede.

Nessas condições, é correto dizer que $F_{\max}$ é dada por:

- [x] $3\dfrac{mv}{\tau}$
- [ ] $4\dfrac{mv}{\tau}$
- [ ] $\dfrac{mv}{\tau}$
- [ ] $0$
- [ ] $1$

# es
Un cuerpo de masa $3m$ y un cuerpo de masa $2m$ están unidos por un hilo que mantiene comprimido entre ellos un resorte de masa despreciable. El sistema está en reposo sobre una mesa cuya fricción también es despreciable. En cierto instante se corta el hilo y el cuerpo de masa $3m$ adquiere una velocidad $v$. El cuerpo de masa $2m$, con la velocidad que adquirió al desprenderse, choca de frente con una pared, de forma totalmente inelástica. Un análisis mostró que la fuerza de interacción de ese cuerpo con la pared, en función del tiempo, se aproxima muy bien con una función triangular de la forma

$$F(t)=\begin{cases}\dfrac t\tau F_{\max}, & \text{si }\ 0\le t\le\tau,\\[6pt] \left(2-\dfrac t\tau\right)F_{\max}, & \text{si }\ \tau<t\le2\tau,\\[6pt] 0, & \text{si }\ t>2\tau,\end{cases}$$

donde $t=0$ es el instante exacto en que la masa toca la pared.

En estas condiciones, es correcto decir que $F_{\max}$ es:

# pistas
1. El resorte empuja a los dos cuerpos con fuerzas opuestas durante el mismo tiempo. Compara sus momentos lineales.
2. El choque es totalmente inelástico contra una pared fija: ¿qué momento le queda al cuerpo?
3. Iguala ese cambio de momento con el área bajo $F(t)$.

# solución
**El corte del hilo.** El sistema parte del reposo, y su momento total sigue siendo cero. El cuerpo de masa $2m$ sale con velocidad $u$ tal que

$$2mu=3mv\quad\Rightarrow\quad u=\frac32v$$

**El choque.** El cuerpo queda en reposo y pierde todo su momento, $2mu=3mv$. El impulso de la pared es el área de un triángulo de base $2\tau$ y altura $F_{\max}$, es decir, $F_{\max}\,\tau$. Entonces

$$F_{\max}=\frac{3mv}{\tau}$$

**Comprobación.** No hizo falta $u$: los dos cuerpos salen con el mismo módulo de momento, y ese es el del cuerpo de masa $3m$. La masa $2m$ no influye en el resultado.

**Un detalle del enunciado.** Dos de las opciones son los números $0$ y $1$. Una fuerza no puede ser el número $1$ sin unidades, y con fuerza cero la pared no detendría al cuerpo.
