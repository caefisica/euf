---
title: Dos cuerpos, un resorte y un choque triangular
topics: [muchas-particulas, newton]
paper: false
---
# pt
Um corpo de massa $4m$ e um corpo de massa $m$ estão ligados através de um barbante que mantém uma mola de massa desprezível comprimida entre os corpos. O sistema está em repouso sobre uma mesa cujo atrito também é desprezível. Em um dado instante, o barbante é cortado e o corpo de massa $4m$ adquire uma velocidade $v$. O corpo de massa $m$, com a velocidade adquirida após se desprender, colide frontalmente com uma parede, de forma totalmente inelástica. Após uma análise, concluiu-se que a força de interação desse corpo com a parede, em função do tempo, aproxima-se muito bem por uma função triangular parametrizada da forma

$$F(t)=\begin{cases}\dfrac t\tau F_{\max}, & \text{se }\ 0\le t\le\tau,\\[6pt] \left(2-\dfrac t\tau\right)F_{\max}, & \text{se }\ \tau<t\le2\tau,\\[6pt] 0, & \text{se }\ t>2\tau,\end{cases}$$

em que $t=0$ corresponde ao exato instante em que a massa toca a parede.

Nessas condições, é correto dizer que $F_{\max}$ é dada por:

- [x] $4\dfrac{mv}{\tau}$
- [ ] $3\dfrac{mv}{\tau}$
- [ ] $\dfrac{mv}{\tau}$
- [ ] $0$
- [ ] $1$

# es
Un cuerpo de masa $4m$ y un cuerpo de masa $m$ están unidos por un hilo que mantiene comprimido entre ellos un resorte de masa despreciable. El sistema está en reposo sobre una mesa cuya fricción también es despreciable. En cierto instante se corta el hilo y el cuerpo de masa $4m$ adquiere una velocidad $v$. El cuerpo de masa $m$, con la velocidad que adquirió al desprenderse, choca de frente con una pared, de forma totalmente inelástica. Un análisis mostró que la fuerza de interacción de ese cuerpo con la pared, en función del tiempo, se aproxima muy bien con una función triangular de la forma

$$F(t)=\begin{cases}\dfrac t\tau F_{\max}, & \text{si }\ 0\le t\le\tau,\\[6pt] \left(2-\dfrac t\tau\right)F_{\max}, & \text{si }\ \tau<t\le2\tau,\\[6pt] 0, & \text{si }\ t>2\tau,\end{cases}$$

donde $t=0$ es el instante exacto en que la masa toca la pared.

En estas condiciones, es correcto decir que $F_{\max}$ es:

# pistas
1. Antes de cortar el hilo el momento lineal total es cero. ¿Cuánto vale después?
2. En un choque totalmente inelástico con una pared fija, el cuerpo se queda quieto.
3. El impulso es el área bajo $F(t)$, y esa gráfica es un triángulo.

# solución
**El corte del hilo.** El momento lineal total sigue siendo cero, así que los dos cuerpos salen con momentos opuestos y del mismo módulo. El del cuerpo de masa $m$ vale

$$p=4mv$$

y su velocidad es $4v$.

**El choque.** El cuerpo se detiene, así que la pared le quita todo ese momento. El impulso es el área del triángulo de base $2\tau$ y altura $F_{\max}$:

$$\int_0^{2\tau}F\,\dd t=\frac12\,(2\tau)\,F_{\max}=F_{\max}\,\tau$$

Entonces

$$F_{\max}\,\tau=4mv\quad\Rightarrow\quad F_{\max}=4\,\frac{mv}{\tau}$$

**Comprobación.** $mv/\tau$ es momento entre tiempo, o sea una fuerza. La fuerza media durante el choque es $4mv/(2\tau)$, la mitad de la máxima, como en todo triángulo.

**Error común.** Usar $v$ como velocidad del cuerpo de masa $m$ da $mv/\tau$. Esa velocidad es la del cuerpo de masa $4m$.
