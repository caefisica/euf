---
title: Trabajo de una fuerza de Lennard-Jones
topics: [newton]
paper: true
---
# pt
Os gases nobres são encontrados na natureza como monoatômicos. A força entre átomos desses gases é atrativa a grandes distâncias e repulsiva a curtas distâncias, o que é bem aproximado por uma força de Lennard-Jones:

$$F(r)=A\left[2\left(\frac{\sigma}{r}\right)^{13}-\left(\frac{\sigma}{r}\right)^{7}\right].$$

Aqui $r$ é a distância centro-a-centro entre os átomos, $\sigma$ é um parâmetro de comprimento e $A$ é justamente o valor da força quando $r=\sigma$. O trabalho feito por esta força para trazer átomos de hélio de uma distância $r=\sigma$ até $2\sigma$, sabendo-se que para o hélio o produto $A\sigma=0{,}021\ \mathrm{eV}$, melhor se aproxima de:

**Obs:** Nesta questão se for conveniente, utilize o resultado:

$$\int_1^{1/2}(2z^{11}-z^5)\,dz=-\frac{21}{8192}$$

- [x] $5{,}4\times10^{-5}\ \mathrm{eV}$
- [ ] $5{,}4\times10^{-3}\ \mathrm{eV}$
- [ ] $2\ \mathrm{eV}$
- [ ] $3\ \mathrm{eV}$
- [ ] $0{,}54\ \mathrm{eV}$

# es
Los gases nobles se encuentran en la naturaleza como monoatómicos. La fuerza entre átomos de esos gases es atractiva a grandes distancias y repulsiva a cortas distancias, lo que se aproxima bien con una fuerza de Lennard-Jones:

$$F(r)=A\left[2\left(\frac{\sigma}{r}\right)^{13}-\left(\frac{\sigma}{r}\right)^{7}\right].$$

Aquí $r$ es la distancia de centro a centro entre los átomos, $\sigma$ es un parámetro de longitud y $A$ es justamente el valor de la fuerza cuando $r=\sigma$. Para el helio, el producto $A\sigma$ vale $0{,}021\ \mathrm{eV}$. El trabajo que hace esta fuerza para llevar átomos de helio de una distancia $r=\sigma$ hasta $2\sigma$ se aproxima mejor a:

**Obs.:** en esta pregunta, si te conviene, usa el resultado:

$$\int_1^{1/2}(2z^{11}-z^5)\,dz=-\frac{21}{8192}$$

# pistas
1. El trabajo es $W=\displaystyle\int_\sigma^{2\sigma}F(r)\,\dd r$.
2. Cambia de variable con $z=\sigma/r$. Los límites pasan a ser $1$ y $1/2$.
3. No olvides el diferencial: $\dd r=-\sigma\,\dd z/z^2$. Baja dos potencias y cambia el signo.

# errores

1. Es cien veces mayor. $21/8192$ es $2{,}6\times10^{-3}$, y por $A\sigma=2{,}1\times10^{-2}\un{eV}$ da $5{,}4\times10^{-5}\un{eV}$.
2. Es imposible: entre $\sigma$ y $2\sigma$ la fuerza nunca pasa de $A$, así que el trabajo no puede superar $A\sigma=0{,}021\un{eV}$.
3. Supera más de cien veces $A\sigma=0{,}021\un{eV}$, que es el trabajo de la fuerza máxima en todo el recorrido.
4. Tiene las cifras correctas, pero es diez mil veces mayor. Ya supera $A\sigma=0{,}021\un{eV}$, el máximo posible.

# solución
El trabajo de una fuerza que depende de $r$ es su integral a lo largo del camino:

$$W=\int_\sigma^{2\sigma}F(r)\,\dd r$$

**Cambio de variable.** La fuerza depende de $\sigma/r$, así que conviene $z=\sigma/r$. Entonces

$$r=\frac\sigma z,\qquad \dd r=-\frac{\sigma}{z^2}\,\dd z$$

Los límites cambian: en $r=\sigma$, $z=1$, y en $r=2\sigma$, $z=\frac12$.

**La integral.** La fuerza es $F=A(2z^{13}-z^7)$:

$$W=\int_1^{1/2}A(2z^{13}-z^7)\left(-\frac{\sigma}{z^2}\right)\dd z$$

Las constantes salen de la integral y el $z^2$ baja dos potencias:

$$W=-A\sigma\int_1^{1/2}(2z^{11}-z^5)\,\dd z$$

Es la integral que da el enunciado, $-21/8192$:

$$W=-A\sigma\left(-\frac{21}{8192}\right)=\frac{21}{8192}\,A\sigma$$

**El número.** Para no dividir a mano con muchas cifras, $21/8192\approx21/8200\approx2{,}56\times10^{-3}$:

$$W\approx(2{,}56\times10^{-3})(0{,}021\un{eV})$$

$$W\approx5{,}4\times10^{-5}\un{eV}$$

**Comprobación.** La integral dada se verifica con la primitiva $(z^{12}-z^6)/6$, que se anula en $z=1$. En $z=\frac12$ vale

$$\frac16\left(\frac1{4096}-\frac1{64}\right)=\frac16\cdot\frac{1-64}{4096}=-\frac{63}{24576}$$

Al simplificar entre 3 queda $-21/8192$.

**Error común.** Esperar un trabajo del orden de $A\sigma$. La fuerza empuja hasta $r=2^{1/6}\sigma\approx1{,}12\,\sigma$ y después atrae. El trabajo positivo del primer tramo y el negativo del segundo casi se cancelan.
