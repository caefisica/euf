---
title: Barra sobre rieles conectada a una batería
topics: [induccion]
paper: true
---
# pt
Uma barra condutora, de comprimento $L$, resistência elétrica $r$ e massa $M$, pode deslizar sem atrito, sobre um par de trilhos condutores paralelos e horizontais de resistência elétrica desprezível (veja a figura). Um campo magnético $\mathbf B$ é perpendicular ao plano dos trilhos e a barra encontra-se inicialmente em repouso ($v_i=0$). Uma bateria de força eletromotriz $\varphi_0$ e resistência interna nula é conectada entre os dois trilhos no instante $t=0$, gerando uma corrente inicial $i_0$. Pede-se: *i*) a força $F(v)$ que age sobre a barra em função da sua velocidade $v$; *ii*) a velocidade $v$ da barra quando a corrente for igual a $1/5$ do seu valor inicial, ou seja, quando $i=i_0/5$.

![Vista de cima de dois trilhos horizontais com uma barra atravessada que se move para a direita com velocidade v. O campo B aponta para dentro da página. No extremo direito, a bateria liga os dois trilhos, com o polo positivo no trilho de cima.](rieles-b.svg)

- [x] $F(v)=\dfrac{LB}{r}(\varphi_0-LBv);\ \ v=\dfrac{4\varphi_0}{5LB}$
- [ ] $F(v)=\dfrac{LB}{r}(\varphi_0+LBv);\ \ v=\dfrac{4\varphi_0}{5LB}$
- [ ] $F(v)=\dfrac{LB}{r}\varphi_0;\ \ v=\dfrac{4\varphi_0}{5LBM}$
- [ ] $F(v)=-\dfrac{LB}{r}(LBv);\ \ v=\dfrac{\varphi_0}{5LB}$
- [ ] $F(v)=\dfrac{LB}{r}(\varphi_0-LBv);\ \ v=\dfrac{\varphi_0}{5LBM}$

# es
Una barra conductora, de longitud $L$, resistencia eléctrica $r$ y masa $M$, puede deslizar sin fricción sobre un par de rieles conductores paralelos y horizontales de resistencia eléctrica despreciable (mira la figura). Un campo magnético $\mathbf B$ es perpendicular al plano de los rieles y la barra está inicialmente en reposo ($v_i=0$). En el instante $t=0$ se conecta entre los dos rieles una batería de fuerza electromotriz $\varphi_0$ y resistencia interna nula, que genera una corriente inicial $i_0$. Se pide: *i*) la fuerza $F(v)$ que actúa sobre la barra en función de su velocidad $v$; *ii*) la velocidad $v$ de la barra cuando la corriente sea $1/5$ de su valor inicial, es decir, cuando $i=i_0/5$.

![Vista desde arriba de dos rieles horizontales con una barra atravesada que se mueve hacia la derecha con velocidad v. El campo B apunta hacia dentro de la página. En el extremo derecho, la batería une los dos rieles, con el polo positivo en el riel de arriba.](rieles-b.svg)

# pistas
1. Al moverse, la barra corta líneas de campo y aparece en ella una fem $LBv$. ¿Ayuda a la batería o se le opone?
2. Escribe la corriente como la fem neta dividida entre $r$. La fuerza sobre la barra es $iLB$.
3. Al inicio $v=0$, y eso da $i_0$.

# solución
La barra que se mueve con velocidad $v$ genera una fem $LBv$. Por la ley de Lenz, se opone a la corriente que la empuja. La corriente es entonces

$$i=\frac{\varphi_0-LBv}{r}$$

y la fuerza magnética sobre la barra vale

$$F(v)=iLB=\frac{LB}{r}(\varphi_0-LBv)$$

Al inicio $v=0$ e $i_0=\varphi_0/r$. Cuando $i=i_0/5$,

$$\varphi_0-LBv=\frac{\varphi_0}{5}\quad\Rightarrow\quad v=\frac{4\varphi_0}{5LB}$$

**Comprobación.** La barra se acelera hasta que su fem iguala a la de la batería, en $v=\varphi_0/(LB)$. Ahí la corriente y la fuerza se anulan. La velocidad hallada es menor que ese límite, como debe ser, y no depende de la masa.
