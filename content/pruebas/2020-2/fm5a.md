---
title: Energía para lanzar una nave a 3/5 de la velocidad de la luz
topics: [relatividad]
paper: false
---
# pt
Há um plano para enviar uma frota de espaçonaves robóticas do tamanho de smartphones até Alpha Centauri. As espaçonaves seriam dotadas de "velas solares" que refletiriam a luz de lasers disparados da Terra, impulsionando-as rapidamente até uma fração considerável da velocidade da luz. Para efeito deste problema, suponha que essa fração fosse de 3/5.

Se a massa de uma espaçonave for de 200 gramas, quanta energia terá que ser fornecida para que ela atinja a velocidade desejada?

- [x] $4{,}5\times10^{15}$ J
- [ ] $4{,}5\times10^{11}$ J
- [ ] $4{,}5\times10^{13}$ J
- [ ] $4{,}5\times10^{17}$ J
- [ ] $4{,}5\times10^{19}$ J

# es
Hay un plan para enviar una flota de naves robóticas del tamaño de un teléfono hasta Alfa Centauri. Las naves tendrían "velas solares" que reflejarían la luz de láseres disparados desde la Tierra, y así alcanzarían rápido una fracción considerable de la velocidad de la luz. Para este problema, supón que esa fracción es 3/5.

Si la masa de una nave es de 200 gramos, ¿cuánta energía hay que darle para que alcance la velocidad deseada?

# pistas
1. A esta velocidad $\frac12mv^2$ ya no sirve. La energía que hay que dar es la cinética relativista.
2. $K=(\gamma-1)mc^2$, con $\gamma=1/\sqrt{1-v^2/c^2}$. Con $v/c=3/5$ la raíz sale exacta.

# errores

1. Con esa energía la nave solo llega a $0{,}007\,c$. Para $\frac35c$ hace falta $\frac14mc^2$, y $mc^2=1{,}8\times10^{16}\un J$.
2. Con esa energía la nave solo llega a $0{,}07\,c$. Para $\frac35c$ hace falta $\frac14mc^2$, y $mc^2=1{,}8\times10^{16}\un J$.
3. Es $25$ veces la energía en reposo de la nave. Con $v=\frac35c$, $\gamma-1=\frac14$ y la energía cinética es solo un cuarto de $mc^2$.
4. Es $2500$ veces la energía en reposo de la nave. Con $v=\frac35c$, $\gamma-1=\frac14$ y la energía cinética es solo un cuarto de $mc^2$.

# solución
**El factor de Lorentz.** Con $v=\frac35c$:

$$\gamma=\frac1{\sqrt{1-(3/5)^2}}=\frac1{\sqrt{16/25}}=\frac54$$

**La energía.** La nave parte del reposo con energía $mc^2$ y termina con $\gamma mc^2$. La diferencia es la energía cinética que hay que darle:

$$K=\gamma mc^2-mc^2=(\gamma-1)mc^2=\frac14mc^2$$

**El número.** La masa es $200\un{g}=0{,}2\un{kg}$:

$$mc^2=(0{,}2)(3\times10^8)^2\un{J}=1{,}8\times10^{16}\un{J}$$

$$K=\frac{1{,}8\times10^{16}}4\un{J}=4{,}5\times10^{15}\un{J}$$

**Comprobación.** La fórmula clásica da $\frac12mv^2=\frac12(0{,}2)(1{,}8\times10^8)^2\approx3{,}2\times10^{15}\un{J}$. Es del mismo orden y algo menor. Así debe ser, porque la energía cinética relativista crece más rápido con la velocidad.

**Atajo.** Las opciones solo cambian en la potencia de 10. Basta la estimación clásica para elegir.

**Error común.** Dejar la masa en gramos. El resultado sale mil veces mayor.
