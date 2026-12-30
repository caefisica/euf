---
title: Un cilindro que frena de 100 a 50 rad/s
topics: [cuerpo-rigido]
paper: false
---
# pt
Um cilindro possui um momento de inércia de $4\un{kg\cdot m^2}$ ao redor de um eixo fixo que passa pelo seu centro. Inicialmente, esse cilindro gira com uma velocidade de $100$ radianos por segundo ao redor do eixo. Um torque constante, que aponta ao longo do eixo de rotação, é aplicado por $10$ segundos até reduzir sua velocidade angular para $50$ radianos por segundo. A magnitude desse torque é de:

- [x] $20\un{N\cdot m}$
- [ ] $10\un{N\cdot m}$
- [ ] $3000\un{N\cdot m}$
- [ ] $300\un{N\cdot m}$
- [ ] $40\un{N\cdot m}$

# es
Un cilindro tiene un momento de inercia de $4\un{kg\cdot m^2}$ alrededor de un eje fijo que pasa por su centro. Al inicio, el cilindro gira con una velocidad de $100$ radianes por segundo alrededor del eje. Se aplica un torque constante, que apunta a lo largo del eje de rotación, durante $10$ segundos, hasta reducir su velocidad angular a $50$ radianes por segundo. La magnitud de ese torque es:

# pistas
1. Es la segunda ley de Newton para la rotación: el torque cambia el momento angular $I\omega$.
2. Con torque constante, $|\tau|=I\,\dfrac{|\Delta\omega|}{\Delta t}$. Halla primero cuánto cambia $\omega$ en cada segundo.

# errores

1. Es la mitad de lo necesario. En $10\un s$ solo bajaría la velocidad $25\un{rad/s}$, hasta $75\un{rad/s}$.
2. Resta los cuadrados de las velocidades: $4\,(100^2-50^2)/10$. El torque es $I\,\Delta\omega/\Delta t$, sin cuadrados.
3. Resta los cuadrados y divide entre $10^2$. Con ese torque el cilindro se detendría en menos de $2\un s$.
4. Usa la velocidad inicial, $100\un{rad/s}$, en lugar del cambio, $50\un{rad/s}$. Ese torque detendría el cilindro por completo.

# solución
La segunda ley de Newton para la rotación alrededor de un eje fijo dice que el torque $\tau$ es el momento de inercia $I$ por la aceleración angular $\alpha=\dd\omega/\dd t$:

$$\tau=I\alpha$$

**Aceleración angular.** El torque es constante e $I$ no cambia, así que $\alpha$ también es constante. Entonces es igual al cambio de $\omega$ dividido entre el tiempo:

$$\alpha=\frac{\omega_f-\omega_i}{\Delta t}=\frac{50-100}{10}\un{rad/s^2}=-5\un{rad/s^2}$$

El signo negativo indica que el cilindro frena.

**Torque.** En módulo,

$$|\tau|=I|\alpha|=(4\un{kg\cdot m^2})(5\un{rad/s^2})=20\un{N\cdot m}$$

Las unidades cuadran: $\un{kg\cdot m^2/s^2}$ es $(\un{kg\cdot m/s^2})\cdot\un m=\un{N\cdot m}$.

**Comprobación.** El trabajo del torque debe ser igual a la energía cinética que se pierde. Con aceleración constante, el ángulo girado es la velocidad media por el tiempo:

$$\Delta\theta=\frac{100+50}{2}\cdot10=750\un{rad}$$

El trabajo es $20\cdot750=15000\un{J}$, en módulo. La energía perdida es

$$\frac12I(\omega_i^2-\omega_f^2)=\frac12\cdot4\,(10000-2500)=15000\un{J}$$

**Error común.** Usar la velocidad inicial en vez del cambio da $4\cdot100/10=40\un{N\cdot m}$, que es el torque para detener el cilindro por completo en ese tiempo.
