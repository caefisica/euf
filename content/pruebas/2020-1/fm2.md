---
title: Dos partículas que se unen a velocidad relativista
topics: [relatividad]
paper: true
---
# pt
Uma partícula puntiforme de massa $m$, movendo-se inicialmente com velocidade $v=\frac45c$, medida no referencial do laboratório, colide com outra partícula idêntica, inicialmente em repouso no mesmo referencial. Como resultado da colisão, que não envolve perdas de energia total, as duas partículas combinam-se para formar uma única partícula de massa $M$. Tratando relativisticamente o problema, assinale a alternativa correta a respeito da velocidade $v'$ do conjunto após a colisão.

- [x] $v'=\frac58v$
- [ ] $v'=\frac35v$
- [ ] $v'=\frac38v$
- [ ] $v'=v$
- [ ] Não se pode determinar a velocidade $v'$ sem conhecer a massa $M$.

# es
Una partícula puntual de masa $m$ se mueve al inicio con velocidad $v=\frac45c$, medida en el marco del laboratorio, y choca con otra partícula idéntica que está en reposo en ese mismo marco. Como resultado del choque, en el que no se pierde energía total, las dos partículas se combinan y forman una sola partícula de masa $M$. Trata el problema en forma relativista y marca la alternativa correcta sobre la velocidad $v'$ del conjunto después del choque.

- [x] $v'=\frac58v$
- [ ] $v'=\frac35v$
- [ ] $v'=\frac38v$
- [ ] $v'=v$
- [ ] No se puede determinar la velocidad $v'$ sin conocer la masa $M$.

# pistas
1. Se conservan la energía total y el momento lineal. La energía total incluye la de reposo de las dos partículas.
2. Para cualquier partícula, $v=\dfrac{pc^2}{E}$. Con eso no necesitas hallar $M$.
3. Con $v=\frac45c$, el factor $\gamma$ es una fracción sencilla.

# errores

1. Multiplica $v$ por $\frac1\gamma=\frac35$. La velocidad del conjunto es $\frac{pc^2}E$, con el momento y la energía totales.
2. Usa $\gamma=\frac35$, el inverso del valor correcto. Con $v=\frac45c$, $\gamma=\frac53$.
3. El conjunto tiene más masa que la partícula inicial y el mismo momento, así que debe ir más lento.
4. No hace falta conocer $M$. La conservación del momento y la de la energía dan $v'$, y también $M$.

# solución
Se conservan la energía total y el momento lineal. La energía total de cada partícula incluye la de reposo.

**Paso 1: el factor de Lorentz.** Para la partícula que llega con $v=\frac45c$:

$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}=\frac{1}{\sqrt{1-16/25}}=\frac{1}{\sqrt{9/25}}=\frac53$$

**Paso 2: antes del choque.** La partícula en movimiento tiene momento $\gamma mv$ y energía $\gamma mc^2$. La otra está en reposo: su momento es cero y su energía es $mc^2$. En total,

$$p=\gamma mv,\qquad E=\gamma mc^2+mc^2=(\gamma+1)mc^2$$

**Paso 3: después del choque.** Queda una sola partícula de masa $M$ y velocidad $v'$, con $p=\gamma'Mv'$ y $E=\gamma'Mc^2$. Al dividir, $\gamma'M$ se cancela:

$$\frac pE=\frac{\gamma'Mv'}{\gamma'Mc^2}=\frac{v'}{c^2}\quad\Rightarrow\quad v'=\frac{pc^2}{E}$$

No hace falta conocer $M$. Reemplazamos $p$ y $E$, que son los mismos de antes del choque:

$$v'=\frac{\gamma mv\,c^2}{(\gamma+1)mc^2}=\frac{\gamma}{\gamma+1}\,v$$

$$v'=\frac{5/3}{8/3}\,v=\frac58v$$

**Comprobación.** $v'=\frac58\cdot\frac45c=\frac c2$, menor que $c$. A velocidades bajas $\gamma\to1$ y la fórmula da $v'=v/2$, el resultado clásico para dos masas iguales que se quedan pegadas.

**La masa final.** También se puede hallar, con $M^2c^4=E^2-p^2c^2$. Aquí $E=\frac83mc^2$ y $pc=\frac53\cdot\frac45mc^2=\frac43mc^2$:

$$M^2=\left(\frac{64}{9}-\frac{16}{9}\right)m^2=\frac{16}{3}m^2\quad\Rightarrow\quad M=\frac{4}{\sqrt3}m\approx2{,}31\,m$$

Es más que $2m$: parte de la energía cinética pasó a ser masa.

**Error común.** Usar $\gamma=\frac35$, el inverso del valor correcto, da $\frac38v$. El otro error es creer que falta un dato porque no se conoce $M$: las dos leyes de conservación bastan.
