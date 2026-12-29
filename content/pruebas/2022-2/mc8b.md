---
title: Energía que queda después de una vuelta con fricción
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m=0{,}20\ \mathrm{kg}$ é obrigada a mover-se em um círculo de raio $R=1{,}20\ \mathrm m$ sobre uma mesa. O coeficiente de atrito cinético entre a partícula e a mesa é $\mu=0{,}02$. Em $t=0$, o módulo da velocidade da partícula é de $10\ \mathrm{m/s}$. Após uma volta, qual é o trabalho feito pela força de atrito $(W)$ e a energia cinética da partícula $(K)$? Considere $g=10\ \mathrm{m/s^2}$ e $\pi=3{,}1$.

- [x] $W=-0{,}30\ \mathrm J$, $K=9{,}70\ \mathrm J$
- [ ] $W=-0{,}60\ \mathrm J$, $K=9{,}40\ \mathrm J$
- [ ] $W=-0{,}20\ \mathrm J$, $K=9{,}80\ \mathrm J$
- [ ] $W=-0{,}30\ \mathrm J$, $K=10{,}30\ \mathrm J$
- [ ] $W=-0{,}60\ \mathrm J$, $K=9{,}70\ \mathrm J$

# es
Una partícula de masa $m=0{,}20\ \mathrm{kg}$ está obligada a moverse en un círculo de radio $R=1{,}20\ \mathrm m$ sobre una mesa. El coeficiente de fricción cinética entre la partícula y la mesa es $\mu=0{,}02$. En $t=0$, el módulo de la velocidad de la partícula es $10\ \mathrm{m/s}$. Después de una vuelta, ¿cuál es el trabajo hecho por la fuerza de fricción $(W)$ y la energía cinética de la partícula $(K)$? Considera $g=10\ \mathrm{m/s^2}$ y $\pi=3{,}1$.

# pistas
1. La fricción siempre apunta en contra de la velocidad. ¿Se cancela su trabajo al cerrar la vuelta?
2. El módulo de la fricción es $\mu mg$. Multiplícalo por la distancia recorrida, $2\pi R$.
3. La fuerza que mantiene a la partícula en el círculo es perpendicular a la velocidad y no hace trabajo. Usa $W=\Delta K$.

# errores

1. Es el trabajo de dos vueltas, o de una con el diámetro en lugar del radio. Una vuelta mide $2\pi R\approx7{,}4\ \mathrm m$.
2. Con una fricción de $0{,}04\ \mathrm N$, ese trabajo pide un recorrido de $5\ \mathrm m$. Una vuelta mide $2\pi R\approx7{,}4\ \mathrm m$.
3. El trabajo es correcto, pero lo resta en vez de sumarlo. La fricción quita energía, y $K$ no puede pasar de los $10\ \mathrm J$ iniciales.
4. Los dos valores no concuerdan: si la fricción quita $0{,}60\ \mathrm J$, quedan $9{,}40\ \mathrm J$, no $9{,}70\ \mathrm J$.

# solución
Se halla el trabajo de la fricción en una vuelta. El teorema del trabajo y la energía dice cuánta energía cinética queda.

**Fricción.** La mesa es horizontal, así que la normal es igual al peso, $N=mg$. La fricción cinética tiene módulo constante:

$$f=\mu mg=0{,}02\cdot0{,}20\cdot10=0{,}04\ \mathrm N$$

**Trabajo.** En cada tramo $\dd s$ de la circunferencia la fricción apunta en contra del movimiento, así que $\dd W=-f\,\dd s$. Como $f$ es constante, al sumar toda la vuelta queda $W=-f\,d$, con $d$ la longitud recorrida:

$$d=2\pi R=2\,(3{,}1)(1{,}20)=7{,}44\ \mathrm m$$

$$W=-(0{,}04)(7{,}44)=-0{,}298\ \mathrm J$$

$$W\approx-0{,}30\ \mathrm J$$

**Energía cinética inicial.**

$$K_0=\frac12mv_0^2=\frac12(0{,}20)(10)^2=10\ \mathrm J$$

**Energía cinética final.** El peso y la normal son verticales, y la fuerza que mantiene el círculo apunta al centro. Las tres son perpendiculares a la velocidad y no hacen trabajo. Solo cuenta la fricción:

$$K=K_0+W\approx10-0{,}30=9{,}70\ \mathrm J$$

**Comprobación.** La fricción solo puede quitar energía: $W<0$ y $K<K_0$. La opción con $K$ mayor que $10\ \mathrm J$ no puede ser.
