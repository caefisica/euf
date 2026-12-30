---
title: Grano de polvo entre la gravedad y la luz de una estrella
topics: [ondas]
paper: true
---
# pt
Uma partícula de densidade $\rho$ perfeitamente esférica de raio $r$ dista de $d$ de uma estrela de massa $M$ e raio $R$ cuja potência radiativa é $P$. Se $G$ é a constante universal da gravitação e $c$ é a velocidade da luz no vácuo, qual é o raio $r$ dessa partícula para que a atração gravitacional seja igual à força devido à pressão de radiação? Assuma que a partícula absorve perfeitamente a radiação incidente e que $d\gg R$.

- [x] $3P/(16\pi GM\rho c)$
- [ ] $3P/(8\pi GM\rho c)$
- [ ] $3P/(16\pi GM\rho cd)$
- [ ] $3P/(8\pi GM\rho cd)$
- [ ] $3P/(4\pi GM\rho c)$

# es
Una partícula de densidad $\rho$, perfectamente esférica y de radio $r$, está a una distancia $d$ de una estrella de masa $M$ y radio $R$ cuya potencia radiada es $P$. Si $G$ es la constante de gravitación universal y $c$ es la velocidad de la luz en el vacío, ¿cuál debe ser el radio $r$ de la partícula para que la atracción gravitatoria sea igual a la fuerza debida a la presión de radiación? Supón que la partícula absorbe perfectamente la radiación incidente y que $d\gg R$.

# pistas
1. A la distancia $d$, la potencia $P$ está repartida en una esfera de área $4\pi d^2$. Eso da la intensidad $I$.
2. Si la radiación se absorbe por completo, la presión es $I/c$. Actúa sobre la sección transversal $\pi r^2$ de la partícula.
3. La masa de la partícula es $\frac43\pi r^3\rho$. Iguala las dos fuerzas y mira qué se cancela.

# errores

1. Usa la presión $2I/c$, que es la de un espejo plano que refleja toda la luz. Aquí la partícula la absorbe, y la presión es $I/c$.
2. Sobra la distancia $d$. Las dos fuerzas caen como $1/d^2$, así que $d$ se cancela.
3. Tiene dos errores: usa la presión de un espejo, $2I/c$, y deja una $d$ que se cancela, porque las dos fuerzas caen como $1/d^2$.
4. Usa toda la superficie de la partícula, $4\pi r^2$. La luz llega de un solo lado, y el área que la recibe es la del círculo, $\pi r^2$.

# solución
Se escriben las dos fuerzas sobre la partícula a la distancia $d$ y se igualan.

**Intensidad de la luz.** La estrella radia la potencia $P$ en todas las direcciones. Como $d\gg R$, se la trata como un punto. A la distancia $d$, la potencia está repartida en una esfera de área $4\pi d^2$:

$$I=\frac{P}{4\pi d^2}$$

**Presión de radiación.** La luz con energía $U$ lleva momento $U/c$. Si se absorbe por completo, entrega todo ese momento, y la presión es

$$p_{\text{rad}}=\frac Ic=\frac{P}{4\pi d^2c}$$

**Fuerza de la radiación.** La partícula intercepta la luz que caería en su sombra, un círculo de radio $r$ y área $\pi r^2$. No es toda su superficie, $4\pi r^2$:

$$F_{\text{rad}}=\frac{P}{4\pi d^2c}\,\pi r^2=\frac{Pr^2}{4cd^2}$$

**Fuerza gravitatoria.** La masa de la partícula es densidad por volumen, $m=\frac43\pi r^3\rho$:

$$F_g=\frac{GMm}{d^2}=\frac{4\pi GM\rho\,r^3}{3d^2}$$

**Equilibrio.** Se iguala $F_{\text{rad}}=F_g$:

$$\frac{Pr^2}{4cd^2}=\frac{4\pi GM\rho\,r^3}{3d^2}$$

Se cancelan $d^2$ y $r^2$:

$$\frac{P}{4c}=\frac{4\pi GM\rho\,r}{3}$$

y se despeja $r$:

$$r=\frac{3P}{16\pi GM\rho c}$$

**Comprobación.** Las dos fuerzas caen como $1/d^2$, así que $d$ no puede aparecer en la respuesta. Con los datos del Sol ($P\approx3{,}8\times10^{26}\un W$, $M\approx2{,}0\times10^{30}\un{kg}$) y $\rho\approx10^3\un{kg/m^3}$ sale $r\approx0{,}6\un{\mu m}$, el tamaño de un grano de polvo fino.

**Error común.** Usar la presión $2I/c$, que es la de un espejo plano que refleja toda la luz. Eso daría $3P/(8\pi GM\rho c)$. Aquí la partícula absorbe.
