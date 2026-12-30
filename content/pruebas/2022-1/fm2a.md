---
title: Nave que expulsa masa a 0,60c
topics: [relatividad]
paper: true
---
# pt
Uma espaçonave de massa $1{,}0\times10^6\un{kg}$ se move no espaço com uma velocidade $v_i=1{,}0\times10^5\un{m/s}$ quando ejeta uma massa de $2{,}0\times10^3\un{kg}$ com uma velocidade $0{,}60c$ em relação à espaçonave, onde $c=3{,}0\times10^8\un{m/s}$ é a velocidade da luz no vácuo. Após a ejeção, a espaçonave passa a se mover com uma velocidade $v_f$ maior que $v_i$, mas ainda muito menor que $c$. Determine o valor de $v_f$.

- [x] $5{,}5\times10^5\un{m/s}$
- [ ] $9{,}0\times10^5\un{m/s}$
- [ ] $4{,}6\times10^5\un{m/s}$
- [ ] $5{,}8\times10^5\un{m/s}$
- [ ] $7{,}0\times10^5\un{m/s}$

# es
Una nave espacial de masa $1{,}0\times10^6\un{kg}$ se mueve en el espacio con una velocidad $v_i=1{,}0\times10^5\un{m/s}$ cuando expulsa una masa de $2{,}0\times10^3\un{kg}$ con una velocidad $0{,}60c$ respecto a la nave, donde $c=3{,}0\times10^8\un{m/s}$ es la velocidad de la luz en el vacío. Después de la expulsión, la nave se mueve con una velocidad $v_f$ mayor que $v_i$, pero todavía mucho menor que $c$. Determina el valor de $v_f$.

# pistas
1. Usa el sistema de referencia donde la nave está en reposo justo antes de la expulsión. ¿Cuánto vale ahí el momento total?
2. La masa expulsada es rápida: su momento es $\gamma mv$. La nave es lenta: basta con $M\,\Delta v$.
3. Al volver al sistema original, todas las velocidades de la nave son mucho menores que $c$, así que se suman como en la mecánica clásica.

# errores

1. Es el resultado si la masa saliera a $0{,}80c$. Aquí sale a $0{,}60c$.
2. Usa $p=mv$ para la masa expulsada. A $0{,}60c$ hace falta el factor $\gamma=1{,}25$.
3. Es lo que daría una masa expulsada a $0{,}80c$ y sin el factor $\gamma$. Aquí sale a $0{,}60c$, con $\gamma=1{,}25$.
4. Equivale a tomar $p=mc$ para la masa expulsada. A $0{,}60c$, $\gamma mv$ es solo $0{,}75\,mc$.

# solución
No hay fuerzas externas, así que el momento total se conserva. Conviene usar el sistema donde la nave estaba en reposo antes de expulsar la masa: allí el momento total es cero.

**Momento de la masa expulsada.** Su velocidad es $0{,}60c$, demasiado alta para usar $p=mv$. El momento relativista es $p=\gamma mv$, con

$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}=\frac{1}{\sqrt{1-0{,}60^2}}=\frac{1}{0{,}80}=1{,}25$$

La velocidad es $v=0{,}60\,(3{,}0\times10^8\un{m/s})=1{,}8\times10^8\un{m/s}$, y entonces

$$p=\gamma mv=1{,}25\,(2{,}0\times10^3)(1{,}8\times10^8)\un{kg\,m/s}$$

$$p=4{,}5\times10^{11}\un{kg\,m/s}$$

**Lo que gana la nave.** El momento total sigue siendo cero. Si la masa sale hacia atrás con momento $p$, la nave recibe el mismo momento hacia adelante. La masa expulsada es solo el 0,2 % de la nave, cuya masa sigue siendo $M\approx1{,}0\times10^6\un{kg}$. La velocidad que gana es pequeña frente a $c$, así que para la nave sí vale $p=M\,\Delta v$:

$$\Delta v=\frac pM\approx\frac{4{,}5\times10^{11}}{1{,}0\times10^6}\un{m/s}=4{,}5\times10^5\un{m/s}$$

**Velocidad final.** Las velocidades $v_i$ y $\Delta v$ son mucho menores que $c$ y se suman como en la mecánica clásica:

$$v_f=v_i+\Delta v\approx(1{,}0+4{,}5)\times10^5\un{m/s}$$

$$v_f\approx5{,}5\times10^5\un{m/s}$$

**Comprobación.** $v_f/c\approx0{,}002$, así que tratar la nave con la mecánica clásica está justificado.

**Error común.** Usar $p=mv$ para la masa expulsada, sin $\gamma$, da $4{,}6\times10^5\un{m/s}$.
