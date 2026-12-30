---
title: Equilibrista sobre una barra que gira
topics: [cuerpo-rigido]
---

# pt

Um equilibrista de massa $m$ está inicialmente parado na extremidade de uma barra larga, horizontal, homogênea, de comprimento $D$ e massa $M=3m$. A barra gira em torno de um eixo vertical que passa pelo seu centro. O equilibrista começa então a caminhar sobre a barra, em direção ao eixo de rotação, com velocidade constante. Considere o período inicial de rotação do sistema igual a $T_0$.

Considere o equilibrista como uma massa puntiforme. Dado: $I_{CM}(\text{barra})=\dfrac1{12}MD^2$.

(a) Determine o torque das forças que atuam sobre o equilibrista em relação ao centro da barra.

(b) Determine o momento angular do sistema quando o equilibrista atinge o centro da barra. Determine o período de rotação do sistema nessa situação.

(c) Determine as energias nas posições inicial e final do sistema. Nesse movimento, a energia do sistema variou?

# es

Un equilibrista de masa $m$ está inicialmente quieto en el extremo de una barra ancha, horizontal, homogénea, de longitud $D$ y masa $M=3m$. La barra gira alrededor de un eje vertical que pasa por su centro. El equilibrista empieza entonces a caminar sobre la barra, hacia el eje de rotación, con velocidad constante. Considera que el período inicial de rotación del sistema es $T_0$.

Considera al equilibrista como una masa puntual. Dato: $I_{CM}(\text{barra})=\dfrac1{12}MD^2$.

(a) Determina el torque de las fuerzas que actúan sobre el equilibrista respecto al centro de la barra.

(b) Determina el momento angular del sistema cuando el equilibrista llega al centro de la barra. Determina el período de rotación del sistema en esa situación.

(c) Determina las energías del sistema en las posiciones inicial y final. En ese movimiento, ¿varió la energía del sistema?

# pistas

(a) El peso y la normal se cancelan. Queda la fricción, y su torque es la derivada del momento angular del equilibrista, $mr^2\omega$. Halla $\omega(r)$ con el momento angular total, que se conserva.

(b) En el centro, un punto no aporta momento de inercia.

(c) Compara $\frac12I\omega^2$ en los dos casos. ¿Quién hace trabajo?

# resultados

(a) Con $v$ la rapidez al caminar y $r$ la distancia al centro:

$$\tau=-\frac{8\pi mD^4\,v\,r}{T_0(D^2+4r^2)^2}$$

El signo indica que se opone al giro. El torque externo sobre el sistema completo, a lo largo del eje, es nulo.

(b) $L=\dfrac{\pi mD^2}{T_0}$, igual que al inicio, y $T=\dfrac{T_0}2$

(c) $E_i=\dfrac{\pi^2mD^2}{T_0^2}$ y $E_f=\dfrac{2\pi^2mD^2}{T_0^2}$

La energía se duplica: el equilibrista hace trabajo al caminar.

# solución

(a) **Fuerzas.** Sobre el equilibrista actúan el peso, la normal y la fricción de la barra. Los torques del peso y de la normal se cancelan. La parte radial de la fricción pasa por el eje y no da torque. Queda la parte tangencial.

**Momento de inercia del sistema.** Con el equilibrista a una distancia $r$ y $M=3m$:

$$I(r)=\frac{3mD^2}{12}+mr^2=m\bigg(\frac{D^2}4+r^2\bigg)$$

**Conservación.** Ninguna fuerza externa da torque a lo largo del eje, así que $L=I\omega$ es constante. Al inicio $r=D/2$ y $\omega_0=2\pi/T_0$:

$$L=m\bigg(\frac{D^2}4+\frac{D^2}4\bigg)\omega_0=\frac{mD^2\omega_0}2$$

$$\omega(r)=\frac L{I(r)}=\frac{2D^2\omega_0}{D^2+4r^2}$$

**Torque sobre el equilibrista.** Es la derivada de su momento angular, $\ell=mr^2\omega$, con $\dot r=-v$:

$$\ell=2mD^2\omega_0\,\frac{r^2}{D^2+4r^2}$$

$$\tau=\frac{d\ell}{dr}\,\dot r=-2mD^2\omega_0\,v\,\frac{2D^2r}{(D^2+4r^2)^2}$$

Con $\omega_0=2\pi/T_0$:

$$\tau=-\frac{8\pi mD^4\,v\,r}{T_0(D^2+4r^2)^2}$$

El equilibrista pierde momento angular al acercarse al eje. La barra recibe el torque opuesto y gira más rápido.

(b) **Momento angular.** Se conserva:

$$L=\frac{mD^2\omega_0}2=\frac{\pi mD^2}{T_0}$$

**Período.** En el centro, $I=mD^2/4$:

$$\omega=\frac LI=2\omega_0\;\Rightarrow\;T=\frac{T_0}2$$

(c) **Energía inicial.** Con $I=mD^2/2$:

$$E_i=\frac12\cdot\frac{mD^2}2\,\omega_0^2=\frac{\pi^2mD^2}{T_0^2}$$

**Energía final.** Con $I=mD^2/4$ y $\omega=2\omega_0$:

$$E_f=\frac12\cdot\frac{mD^2}4\,(2\omega_0)^2=\frac{2\pi^2mD^2}{T_0^2}$$

**Variación.** Es la energía de rotación, con el equilibrista quieto sobre la barra al inicio y al final. Se duplica:

$$\Delta E=\frac{\pi^2mD^2}{T_0^2}$$

La aporta el equilibrista: para acercarse al eje debe empujar hacia dentro con los pies, y ese trabajo sale de su energía interna.
