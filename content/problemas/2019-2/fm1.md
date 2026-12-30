---
title: Batalla entre dos naves
topics: [relatividad]
---

# pt

Uma batalha espacial entre duas naves de civilizações diferentes, A e B, em repouso uma em relação à outra, acaba em destruição mútua. Um observador C, em repouso em relação às duas naves e para quem a distância entre elas era $L$, observa a nave da civilização A explodir um tempo $T$ antes da explosão da outra nave. Um outro observador D move-se com velocidade de magnitude $u$ em relação ao primeiro observador, ao longo da linha que separava as duas naves.

(a) Supondo uma situação em que $L=1.000$ km e $u=\frac{24}{25}c$, sendo $c$ a velocidade da luz no vácuo, qual era a distância entre as naves no referencial do observador D?

(b) Em outra situação, supondo $L=1.000$ km e $T=1$ ms, qual deveria ser a magnitude mínima da velocidade $u$ para que o observador D registrasse a explosão da nave da civilização B como tendo ocorrido **antes** da explosão da nave da civilização A?

(c) Considere que toda a energia de repouso da nave da civilização A tenha sido liberada na explosão e que o veículo do observador C tenha capturado toda essa energia, convertendo-a em energia cinética. Sendo iguais as massas da nave da civilização A e a do veículo de C, determine a velocidade $v$ que o veículo atinge após absorver a energia da explosão.

# es

Una batalla espacial entre dos naves de civilizaciones distintas, A y B, en reposo una respecto a la otra, acaba en destrucción mutua. Un observador C, en reposo respecto a las dos naves y para quien la distancia entre ellas era $L$, observa que la nave de la civilización A explota un tiempo $T$ antes que la otra. Otro observador, D, se mueve con una velocidad de magnitud $u$ respecto al primero, a lo largo de la línea que separaba las naves.

(a) Si $L=1000$ km y $u=\frac{24}{25}c$, donde $c$ es la velocidad de la luz en el vacío, ¿cuál era la distancia entre las naves en el sistema de referencia de D?

(b) En otra situación, con $L=1000$ km y $T=1$ ms, ¿cuál debería ser la magnitud mínima de la velocidad $u$ para que D registre la explosión de la nave B **antes** que la de la nave A?

(c) Supón que toda la energía de reposo de la nave A se liberó en la explosión, y que el vehículo del observador C capturó toda esa energía y la convirtió en energía cinética. Si la nave A y el vehículo de C tienen la misma masa, determina la velocidad $v$ que alcanza el vehículo tras absorber la energía de la explosión.

# pistas

(a) $L$ es la distancia en el sistema donde las naves están en reposo. ¿D mide más o menos?

(b) Escribe con la transformación de Lorentz el tiempo entre las explosiones para D. ¿Cuándo cambia de signo?

(c) La energía cinética relativista es $(\gamma-1)mc^2$. ¿Cuánta energía recibe el vehículo?

# resultados

(a) $L'=280$ km

(b) $u_{\min}=\dfrac{c^2T}L=0{,}3c\approx9\times10^7$ m/s, en el sentido de A hacia B. Con ese valor las explosiones son simultáneas para D. Con uno mayor, B explota antes.

(c) $v=\dfrac{\sqrt3}2c\approx0{,}87c$

# solución

(a) Las naves están en reposo para C, así que $L$ es la longitud propia. D la ve contraída:

$$L'=L\sqrt{1-\frac{u^2}{c^2}}$$

Con $u/c=24/25$, la raíz es:

$$\sqrt{1-\frac{576}{625}}=\sqrt{\frac{49}{625}}=\frac7{25}$$

$$L'=1000\cdot\frac7{25}=280\text{ km}$$

(b) **Sucesos para C.** Ponemos el eje $x$ de A hacia B. Entre la explosión de A y la de B:

$$\Delta x=L,\quad\Delta t=T$$

**Para D.** Si D se mueve de A hacia B con velocidad $u$, la transformación de Lorentz da:

$$\Delta t'=\gamma\left(T-\frac{uL}{c^2}\right)$$

B explota antes que A si $\Delta t'<0$. Como $\gamma>0$:

$$u>\frac{c^2T}L$$

Si D se moviera de B hacia A, el segundo término sumaría y el orden nunca cambiaría.

**Valor.** Con $T=10^{-3}$ s y $L=10^6$ m:

$$\frac{c^2T}L=c\cdot\frac{(3\times10^8)(10^{-3})}{10^6}=0{,}3c$$

$$u_{\min}=0{,}3c\approx9\times10^7\text{ m/s}$$

**¿Se rompe la causalidad?** No. En $1$ ms la luz recorre $300$ km, menos que los $1000$ km entre las naves. Ninguna explosión pudo causar la otra, y por eso su orden depende del observador.

(c) La nave A libera $mc^2$. El vehículo tiene la misma masa $m$, parte del reposo y convierte todo en energía cinética:

$$(\gamma-1)mc^2=mc^2$$

$$\gamma=\frac1{\sqrt{1-v^2/c^2}}=2$$

Elevamos al cuadrado y despejamos:

$$1-\frac{v^2}{c^2}=\frac14$$

$$v=\frac{\sqrt3}2c\approx0{,}87c$$
