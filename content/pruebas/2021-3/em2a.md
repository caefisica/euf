---
title: Esfera cargada dentro de una cáscara conductora
topics: [electrostatica]
paper: true
---
# pt
Uma casca esférica condutora e neutra, de raio interno $a$ e raio externo $b$, possui, no seu interior, uma esfera de raio $c$ uniformemente carregada com densidade volumétrica de carga $\rho>0$. A esfera e a casca esférica são concêntricas, com $c<a$. Qual é o módulo do campo elétrico na região $c<r<a$?

- [x] $E(r)=\dfrac{\rho c^3}{3\epsilon_0r^2}$
- [ ] $E(r)=\dfrac{\rho c^2}{3\epsilon_0r}$
- [ ] $E(r)=\dfrac{\rho c^3}{2\pi\epsilon_0r^2}$
- [ ] $E(r)=\dfrac{\rho c^2}{2\pi\epsilon_0r}$
- [ ] $E(r)=\dfrac{\rho(c-a)^3}{4\pi\epsilon_0r^2}$

# es
Una cáscara esférica conductora y neutra, de radio interno $a$ y radio externo $b$, tiene en su interior una esfera de radio $c$ cargada uniformemente con densidad volumétrica de carga $\rho>0$. La esfera y la cáscara son concéntricas, con $c<a$. ¿Cuál es el módulo del campo eléctrico en la región $c<r<a$?

# pistas
1. Hay simetría esférica. Aplica la ley de Gauss con una esfera de radio $r$ entre $c$ y $a$.
2. ¿Qué carga queda dentro de esa superficie? ¿Influye la cáscara?

# errores

1. Cae como $1/r$, igual que el campo de un hilo o de un cilindro. Fuera de una esfera cargada cae como $1/r^2$.
2. El factor es incorrecto. La carga es $\frac43\pi\rho c^3$ y el área es $4\pi r^2$: los $\pi$ se cancelan y queda un $3$.
3. Cae como $1/r$, que corresponde a un cilindro, y además conserva un $\pi$ que se cancela entre la carga y el área.
4. Usa $c-a$, pero la carga ocupa toda la esfera de radio $c$. El radio $a$ de la cáscara no influye en esta región.

# solución
La carga tiene simetría esférica, así que el campo es radial y su módulo solo depende de $r$. Con esa simetría, la ley de Gauss basta para hallarlo:

$$\oint\mathbf E\cdot\dd\mathbf A=\frac{Q_{\text{enc}}}{\epsilon_0}$$

**La superficie.** Se toma una esfera concéntrica de radio $r$, con $c<r<a$. En ella el campo es perpendicular a la superficie y tiene el mismo módulo en todos los puntos. El flujo es

$$\oint\mathbf E\cdot\dd\mathbf A=E(r)\,4\pi r^2$$

**La carga encerrada.** Dentro está toda la esfera cargada, de radio $c$. Su densidad es uniforme, y la carga es densidad por volumen:

$$Q_{\text{enc}}=\rho\,\frac43\pi c^3$$

La cáscara está en $r\geq a$, fuera de la superficie. La carga que se induce en su cara interna no cuenta.

**El campo.** Se reemplaza en la ley de Gauss:

$$E(r)\,4\pi r^2=\frac{1}{\epsilon_0}\,\frac{4\pi\rho c^3}{3}$$

El factor $4\pi$ se cancela:

$$E(r)=\frac{\rho c^3}{3\epsilon_0r^2}$$

**Comprobación.** Dentro de la esfera cargada, la misma ley da $E=\rho r/3\epsilon_0$. En el borde $r=c$ las dos expresiones valen $\rho c/3\epsilon_0$: el campo es continuo, como debe ser donde no hay carga superficial.

**Error común.** Elegir un campo que cae como $1/r$, que es el de un hilo largo o un cilindro. Con simetría esférica, fuera de la carga siempre cae como $1/r^2$.
