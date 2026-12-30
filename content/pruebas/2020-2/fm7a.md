---
title: Campo magnético que guía fotoelectrones
topics: [cuantos]
paper: true
---
# pt
Uma técnica de análise de superfícies muito utilizada atualmente é a espectroscopia de fotoelétrons excitados por raios-X, conhecida como XPS (*X-ray photoelectron spectroscopy*). Seus fundamentos baseiam-se no efeito fotoelétrico, em que a absorção de um fóton de energia $hf$ retira um elétron de níveis mais internos do material, desde que a energia do fóton seja maior do que a energia de ligação $E_B$ deste elétron. Nesse caso, o elétron é ejetado com velocidade de módulo $v\ll c$ (não relativístico) e adquire energia cinética $E_c$. Uma maneira de se medir a energia deste fotoelétron é utilizar um aparato como esquematizado na figura. Os fotoelétrons entram por um analisador semiesférico de raio $R$, que utiliza um campo magnético externo de módulo $B$ para guiar suas trajetórias e assim atingirem o detector de elétrons.

![Uma fonte de raios X, à esquerda, ilumina uma amostra horizontal. Os fotoelétrons saem para cima, no sentido +y, entram pela esquerda em um analisador em forma de semicírculo de raio R, curvam-se para a direita, no sentido +x, e descem até o detector. O eixo z aponta para fora da página.](xps.svg)

Se a massa do elétron é $m_0$ e sua carga tem **módulo** $e$, o vetor campo magnético $\vec B$ é

- [x] $-\dfrac{1}{eR}\sqrt{2m_0(hf-E_B)}\,\hat z$.
- [ ] $+\dfrac{1}{eR}\sqrt{2m_0(hf-E_B)}\,\hat z$.
- [ ] $+\dfrac{1}{eR}\sqrt{m_0(hf-E_B)}\,\hat z$.
- [ ] $-\dfrac{R}{e}\sqrt{2m_0(hf-E_B)}\,\hat z$.
- [ ] $-\dfrac{1}{eR}\sqrt{m_0(hf-E_B)}\,\hat z$.

# es
Una técnica de análisis de superficies muy usada hoy es la espectroscopía de fotoelectrones excitados por rayos X, conocida como XPS (*X-ray photoelectron spectroscopy*). Se basa en el efecto fotoeléctrico: la absorción de un fotón de energía $hf$ arranca un electrón de los niveles más internos del material, siempre que la energía del fotón sea mayor que la energía de enlace $E_B$ de ese electrón. En ese caso, el electrón sale con una velocidad de módulo $v\ll c$ (no relativista) y adquiere energía cinética $E_c$. Una manera de medir la energía de este fotoelectrón es usar un aparato como el de la figura. Los fotoelectrones entran por un analizador semiesférico de radio $R$, que usa un campo magnético externo de módulo $B$ para guiar sus trayectorias hasta el detector de electrones.

![Una fuente de rayos X, a la izquierda, ilumina una muestra horizontal. Los fotoelectrones salen hacia arriba, en el sentido +y, entran por la izquierda en un analizador con forma de semicírculo de radio R, se curvan hacia la derecha, en el sentido +x, y bajan hasta el detector. El eje z apunta hacia fuera de la página.](xps.svg)

Si la masa del electrón es $m_0$ y su carga tiene **módulo** $e$, el vector campo magnético $\vec B$ es

# pistas
1. Conservación de la energía: la energía del fotón se reparte entre arrancar el electrón y darle energía cinética.
2. La fuerza magnética hace de fuerza centrípeta: $evB=m_0v^2/R$.
3. Para el sentido, mira la entrada del analizador: la velocidad va hacia $+\hat y$ y la fuerza debe ir hacia $+\hat x$. Recuerda que la carga del electrón es negativa.

# errores

1. Olvida que la carga del electrón es negativa. El módulo es correcto, pero este campo lo desviaría hacia $-x$.
2. Tiene dos errores: olvida el signo de la carga y el $2$ de $p=\sqrt{2m_0E_c}$.
3. $R$ está en el numerador. De $evB=\frac{m_0v^2}R$ sale $B=\frac{m_0v}{eR}$: un radio mayor pide un campo más débil.
4. Falta un $2$ en la raíz. De $E_c=\frac{p^2}{2m_0}$ sale $p=\sqrt{2m_0E_c}$.

# solución
**El momento del electrón.** El fotón entrega $hf$. De esa energía, $E_B$ se gasta en sacar al electrón, y el resto es energía cinética:

$$E_c=hf-E_B=\frac{p^2}{2m_0}$$

$$p=m_0v=\sqrt{2m_0(hf-E_B)}$$

La fórmula clásica vale porque $v\ll c$.

**El módulo del campo.** La fuerza magnética es perpendicular a la velocidad, y es la fuerza centrípeta de la trayectoria de radio $R$:

$$evB=\frac{m_0v^2}R\quad\Rightarrow\quad B=\frac{m_0v}{eR}$$

$$B=\frac1{eR}\sqrt{2m_0(hf-E_B)}$$

**El sentido.** El electrón entra por la izquierda con $\vec v=v\,\hat y$. El centro del semicírculo está a su derecha, así que la fuerza debe apuntar hacia $+\hat x$. La carga es $-e$. Con $\vec B=B_z\hat z$ y $\hat y\times\hat z=\hat x$:

$$\vec F=-e\,\vec v\times\vec B=-e\,vB_z\,\hat x$$

Para que apunte hacia $+\hat x$ hace falta $B_z<0$. El campo entra en la página:

$$\vec B=-\frac1{eR}\sqrt{2m_0(hf-E_B)}\,\hat z$$

**Comprobación.** En lo más alto del semicírculo, $\vec v=v\,\hat x$ y $\hat x\times\hat z=-\hat y$. Con $B_z<0$:

$$\vec F=-e\,v\,B_z(-\hat y)=-e\,v\,|B_z|\,\hat y$$

La fuerza apunta hacia abajo, donde está el centro.

**Error común.** Olvidar el signo de la carga. Da el campo opuesto, que también es una opción.
