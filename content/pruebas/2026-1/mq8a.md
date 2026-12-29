---
title: Pozo infinito que se ensancha poco a poco hasta 2a
topics: [evolucion, potenciales-1d]
paper: false
---
# pt
Uma partícula de massa $m$ está sujeita a um potencial de poço quadrado infinito de largura $a$ e se encontra em um autoestado de energia $E$. O poço é então expandido lentamente para uma largura $2a$. Qual é a razão $E'/E$, sendo $E'$ a energia da partícula após a conclusão da expansão?

- [x] $1/4$
- [ ] $1$
- [ ] $1/2$
- [ ] $0$
- [ ] $1/\sqrt2$

# es
Una partícula de masa $m$ está en un pozo cuadrado infinito de ancho $a$, en un autoestado de energía $E$. Luego el pozo se expande lentamente hasta un ancho $2a$. ¿Cuánto vale la razón $E'/E$, donde $E'$ es la energía de la partícula cuando termina la expansión?

# pistas
1. La palabra clave es "lentamente". ¿Qué dice el teorema adiabático sobre el número cuántico $n$?
2. ¿Cómo depende la energía de un nivel del ancho del pozo?

# errores
1. Supone que la energía se conserva. En una expansión lenta la partícula empuja la pared y pierde energía; lo que se conserva es el número $n$.
2. Toma $E\propto1/L$. En el pozo infinito la energía va como $1/L^2$.
3. La energía solo tendería a cero si el pozo creciera sin límite. Con ancho $2a$ sigue siendo positiva.
4. Toma $E\propto1/\sqrt L$. En el pozo infinito la energía va como $1/L^2$.

# solución
El cambio es lento, así que vale el teorema adiabático: la partícula sigue en el autoestado con el mismo $n$, mientras el nivel cambia con el pozo.

Los niveles de un pozo infinito de ancho $L$ son

$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}$$

Con $n$ fijo, la energía es proporcional a $1/L^2$:

$$\frac{E'}E=\left(\frac a{2a}\right)^2=\frac1{4}$$

**Comprobación.** La función de onda siempre tiene $n$ medias ondas en el pozo. Si el ancho se multiplica por 2, la longitud de onda también, el momento se divide entre 2 y la energía $p^2/2m$ se divide entre 4. La energía baja porque la partícula hace trabajo sobre la pared que se aleja.

**Error común.** Responder 1, como si la energía se conservara. Eso vale para el valor esperado de la energía si la expansión es súbita, no si es lenta.
