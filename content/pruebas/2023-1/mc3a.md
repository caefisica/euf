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

# errores

1. Su impulso es $3mv$, y el cuerpo llega con $4mv$. Todavía le quedaría momento $mv$ hacia la pared.
2. Usa $v$ como velocidad del cuerpo de masa $m$. Esa es la del cuerpo de masa $4m$, y el otro sale con $4v$.
3. Sin fuerza, la pared no detendría al cuerpo.
4. Un número sin unidades no puede ser una fuerza.

# solución
Hay dos etapas. La conservación del momento lineal da la velocidad con que sale el cuerpo de masa $m$. El impulso de la pared lo detiene.

**El corte del hilo.** La mesa no tiene fricción y las fuerzas del resorte son internas, así que el momento lineal total se conserva. Antes era cero. Si $u$ es la velocidad del cuerpo de masa $m$, en sentido contrario a $v$,

$$4mv-mu=0\quad\Rightarrow\quad u=4v$$

Su momento tiene módulo $p=mu=4mv$. No hay fricción en el camino, y llega a la pared con ese mismo momento.

**El choque.** Es totalmente inelástico contra una pared inmóvil: el cuerpo queda en reposo. La pared le quita todo el momento, y el impulso vale

$$\int_0^{2\tau}F\,\dd t=4mv$$

**El impulso como área.** La fuerza sube en línea recta de $0$ a $F_{\max}$ en un tiempo $\tau$ y baja a $0$ en otro $\tau$. La integral es el área de un triángulo de base $2\tau$ y altura $F_{\max}$:

$$\int_0^{2\tau}F\,\dd t=\frac12\,(2\tau)\,F_{\max}=F_{\max}\,\tau$$

**Fuerza máxima.** Se igualan las dos expresiones del impulso:

$$F_{\max}\,\tau=4mv\quad\Rightarrow\quad F_{\max}=4\,\frac{mv}{\tau}$$

**Comprobación.** $mv/\tau$ es momento entre tiempo, o sea una fuerza. La fuerza media durante el choque es $4mv/(2\tau)$, la mitad de la máxima, como en todo triángulo.

**Error común.** Usar $v$ como velocidad del cuerpo de masa $m$ da $mv/\tau$. Esa velocidad es la del cuerpo de masa $4m$.
