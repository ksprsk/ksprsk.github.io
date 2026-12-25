---
layout: post
title: Absolute Values, Places, and Normalization
categories: [note, math]
---

실수체 $\mathbb{R}$을 정의하는 방법은 여러 가지가 있고, $\mathbb{Q}$의 완비화는 대표적인 방식중 하나이다. 그런데 $\mathbb{Q}$ 위에는 우리가 흔히 아는 절댓값 거리 외에도 다양한 거리와 그에 따른 완비화를 정의할 수 있으며, 이들은 소수와 밀접하게 연결되어 있다. 이 현상은 일반 수체 $K$와 그 정수환 $\mathcal{O}_K$에서도 그대로 나타난다.

이 글에서는 그 출발점으로 수체 $K$ 위의 절댓값을 다룬다.

- 수체 $K$ 위의 절댓값을 정의하고, 같은 위상과 완비화를 주는 절댓값들이 거듭제곱 관계로 묶임을 보인다.
- 이 동치류인 자리(place)를 무한자리(Archimedean)와 유한자리(non-Archimedean)로 분류하고, 유한자리에서 $\max$ 부등식이 강제됨을 보인다.
- 완비화 $K_v$가 국소 콤팩트임을 보이고, $(K_v, +)$의 Haar 측도로부터 동치류에 무관한 표준 정규화 $\Delta_v$가 유일하게 결정됨을 보인다.

이 글에서 $K$는 수체, 즉 $\mathbb{Q}$의 유한확대체를 뜻한다. ($\mathbb{Q} \subseteq K$이므로 자연수 $n$과 유리수 $1/n$을 그대로 $K$의 원소로 쓴다.)

---

## Absolute Values

수체 $K$의 덧셈·곱셈 구조와 호환되는 거리 $d(x, y) := \lvert x - y \rvert$를 얻기 위해, 먼저 절댓값의 공리를 잡는다.

> **Definition**<br>
> 수체 $K$ 위의 **절댓값(absolute value)**은 다음 세 조건을 만족하는 함수 $\lvert \cdot \rvert : K \to \mathbb{R}_{\ge 0}$이다.
>
> 1. $\lvert x \rvert = 0 \iff x = 0$
> 2. $\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$ $\quad (\forall x, y \in K)$
> 3. $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$ $\quad (\forall x, y \in K)$

모든 $x \neq 0$에 대해 $\lvert x \rvert = 1$ (그리고 $\lvert 0 \rvert = 0$)로 두면 공리를 만족하는데, 이를 **trivial absolute value**라 한다. 수학에서는 다양한 절댓값과 이들의 관계를 다루게 되는데, 이를 포함해서 다루면 '상당히 귀찮아지기'때문에 보통은 이를 제외한 **nontrivial** 절댓값($\lvert x \rvert \neq 0, 1$인 $x \in K$가 존재)만 다룬다.

$\mathbb{Q}$ 위 표준적인 절댓값(앞으로 $\lvert \cdot \rvert\_\infty$라 표기한다)은, 위 공리를 만족하는 제일 대표적인 사례라고 할 수 있겠다. 어찌보면 이를 일반화한 개념으로 읽을 수도 있다.

서로 다른 절댓값이어도 같은 위상과 완비화를 줄 수 있다. 예컨대 $\mathbb{Q}$ 위의 보통 절댓값 $\lvert \cdot \rvert\_\infty$에 대해 $\lvert x \rvert := \lvert x \rvert\_\infty^{1/2}$를 잡으면 여전히 삼각부등식을 만족하는 절댓값이지만, 수렴하는 수열과 코시 수열은 $\lvert \cdot \rvert\_\infty$와 완전히 같다.

따라서 같은 위상과 완비화를 주는 절댓값들을 하나의 동치류로 묶을 수 있다. 다음 정리는 이 동치관계가 정확히 거듭제곱 관계임을 보여준다.

> **Theorem 1**<br>
> 수체 $K$ 위의 두 nontrivial 절댓값 $\lvert \cdot \rvert_1, \lvert \cdot \rvert_2$에 대하여 다음 네 조건은 동치이다.
> 1. $\lvert \cdot \rvert_1$과 $\lvert \cdot \rvert_2$는 $K$ 위에 같은 위상을 유도한다.
> 2. $\lvert \cdot \rvert_1$과 $\lvert \cdot \rvert_2$는 $K$ 위에 같은 코시 수열을 가진다 (따라서 두 완비화는 표준적으로 동형이다).
> 3. 모든 $x \in K$에 대하여 $\lvert x \rvert_1 < 1 \iff \lvert x \rvert_2 < 1$이다.
> 4. 어떤 $\alpha > 0$가 존재하여, 모든 $x \in K$에 대해 $\lvert x \rvert_2 = \lvert x \rvert_1^\alpha$이다.

<details markdown="1">
<summary> proof.
</summary>

$(4) \implies (1) \implies (3)$, $(4) \implies (2) \implies (3)$, 그리고 $(3) \implies (4)$를 보인다.

- **$(4) \implies (1)$:** 임의의 $x \in K$와 $r > 0$에 대해 $\lbrace y \in K \mid \lvert y - x \rvert_2 < r \rbrace = \lbrace y \in K \mid \lvert y - x \rvert_1 < r^{1/\alpha} \rbrace$이므로 열린공의 모임이 같고, 따라서 유도되는 위상이 같다.
- **$(4) \implies (2)$:** 임의의 $\varepsilon > 0$에 대해 $\lvert x_m - x_n \rvert_2 < \varepsilon \iff \lvert x_m - x_n \rvert_1 < \varepsilon^{1/\alpha}$이므로 코시 수열과 영수열이 모두 일치한다. 따라서 코시 수열의 몫환으로 구성되는 두 완비화는 표준적으로 동형이다.
- **$(1) \implies (3)$:** 절댓값 $\lvert \cdot \rvert_i$에 대해 $\lvert x \rvert_i < 1 \iff \lim\_{n \to \infty} x^n = 0$이다. 두 위상이 같으므로 수열 $(x^n)$의 $0$으로의 수렴 여부가 일치하고, 따라서 $\lvert x \rvert_1 < 1 \iff \lvert x \rvert_2 < 1$이다.
- **$(2) \implies (3)$:** 교대수열 $x, 0, x^2, 0, x^3, 0, \dots$을 생각하자. 이 수열이 $\lvert \cdot \rvert_i$에 대해 코시 수열일 필요충분조건은 $x^n \to 0$, 즉 $\lvert x \rvert_i < 1$이다. 두 절댓값의 코시 수열이 같으므로 $\lvert x \rvert_1 < 1 \iff \lvert x \rvert_2 < 1$이다.
- **$(3) \implies (4)$:** 먼저 $x \neq 0$에 대해 $\lvert x \rvert_1 > 1 \iff \lvert x^{-1} \rvert_1 < 1 \iff \lvert x^{-1} \rvert_2 < 1 \iff \lvert x \rvert_2 > 1$이므로, $\lvert x \rvert_1 = 1 \iff \lvert x \rvert_2 = 1$도 함께 성립한다.

  $\lvert \cdot \rvert_1$이 nontrivial이므로 $\lvert y \rvert_1 \neq 0, 1$인 $y \in K$가 존재하고, $y$ 또는 $y^{-1}$을 택해 $\lvert x_0 \rvert_1 > 1$인 $x_0 \in K^\times$를 잡을 수 있다. 그러면 $\lvert x_0 \rvert_2 > 1$이므로

  $$\alpha := \frac{\log |x_0|_2}{\log |x_0|_1} > 0$$

  이 잘 정의된다. 이제 임의의 $x \in K^\times$에 대해 $\beta_i := \frac{\log \lvert x \rvert_i}{\log \lvert x_0 \rvert_i}$ ($i = 1, 2$)라 두자. 임의의 정수 $m$과 양의 정수 $n$에 대해

  $$\begin{aligned}
  \beta_1 < \frac{m}{n}
  &\iff n \log |x|_1 < m \log |x_0|_1 \\
  &\iff \left|\frac{x^n}{x_0^m}\right|_1 < 1 \\
  &\iff \left|\frac{x^n}{x_0^m}\right|_2 < 1
  \iff \beta_2 < \frac{m}{n}
  \end{aligned}$$

  이다. $\mathbb{Q}$가 $\mathbb{R}$에서 조밀하므로 $\beta_1 = \beta_2$이고, 정리하면 $\log \lvert x \rvert_2 = \alpha \log \lvert x \rvert_1$, 즉 $\lvert x \rvert_2 = \lvert x \rvert_1^\alpha$를 얻는다. $x = 0$일 때는 자명하다. $\blacksquare$

</details>

---

## Places

> **Definition**<br>
> 수체 $K$ 위의 nontrivial 절댓값들에 Theorem 1의 동치관계를 주어 얻은 동치류를 $K$의 **자리(place)**라 한다.

이제 자리를 분류하는 기준은 **아르키메데스 성질**이다. 즉, $0$이 아닌 원소 $x$를 자기 자신에 충분히 여러 번 더했을 때($nx$) 임의의 원소 $y$의 크기를 돌파할 수 있는가?

이는, 앞서 언급한 같은 자리의 절댓값들이 모두 공유하는 성질이다.

(..theorem이든 lemma든 뭐든 따로 만들고 proof 써,)

> **Definition**<br>
> 수체 $K$의 자리 $v$와 그 대표원 $\lvert \cdot \rvert_v$에 대하여,
> - $\sup_{n \in \mathbb{N}} \lvert n \rvert_v = \infty$이면 **Archimedean 자리(무한자리)**,
> - $\sup_{n \in \mathbb{N}} \lvert n \rvert_v < \infty$이면 **non-Archimedean 자리(유한자리)**라 한다.


흔히 non-Archimedean 절댓값을 $\max$ 부등식으로 정의하기도 하지만, 이는 Archimedean이 아니라는 사실의 귀결로도 볼 수 있다.

> **Theorem 2**<br>
> 수체 $K$ 위의 절댓값 $\lvert \cdot \rvert$에 대하여 다음 세 조건은 동치이다.
> 1. $\lvert \cdot \rvert$은 non-Archimedean이다 (즉, $\sup_{n \in \mathbb{N}} \lvert n \rvert < \infty$).
> 2. 모든 $n \in \mathbb{N}$에 대하여 $\lvert n \rvert \le 1$이다.
> 3. 모든 $x, y \in K$에 대하여 $\lvert x + y \rvert \le \max(\lvert x \rvert, \lvert y \rvert)$이다.

<details markdown="1">
<summary> proof.
</summary>

$(1) \implies (2) \implies (3) \implies (1)$의 순서로 동치를 보인다.

- **$(1) \implies (2)$:** 만약 $\lvert n \rvert > 1$인 $n \in \mathbb{N}$이 있다면 $\lvert n^k \rvert = \lvert n \rvert^k \to \infty$이므로 유계성에 모순이다. 따라서 모든 $n \in \mathbb{N}$에 대해 $\lvert n \rvert \le 1$이다.
- **$(2) \implies (3)$:** $x = 0$이면 자명하다. 일반성을 잃지 않고 $\lvert y \rvert \le \lvert x \rvert$라 두면 $z := y/x$ ($\lvert z \rvert \le 1$)에 대해 $\lvert 1 + z \rvert \le 1$만 보이면 충분하다. 임의의 양의 정수 $m$에 대해 이항정리와 삼각부등식을 적용하면

  $$|1 + z|^m = \left|\sum_{k=0}^m \binom{m}{k} z^k\right| \le \sum_{k=0}^m \left|\binom{m}{k}\right| |z|^k \le m + 1$$

  이므로 $\lvert 1 + z \rvert \le (m + 1)^{1/m}$이다. $m \to \infty$를 보내면 $\lvert 1 + z \rvert \le 1$을 얻는다.
- **$(3) \implies (1)$:** $\lvert 1 \rvert = 1$에서 시작해 귀납법으로 모든 $n \in \mathbb{N}$에 대해 $\lvert n \rvert \le 1$이므로 유계다. $\blacksquare$

</details>

---

## Canonical Normalization

자리를 동치류로 묶고 나면, 반대로 각 자리 $v$ 안에서 대표원 선택의 자유를 없애고 자연스러운 표준 정규화를 지정할 수 있는지 묻게되고, 이에 대한 답은 '그렇다'이다. 사실, 그 이상으로 깊은 통일성이 존재한다. 

다만 그럼에도 불구하고 보편적으로는  유한자리와 무한자리에 각각 다른 이유를 들어 정규화를 고르고, 증명도 아예 다른 방식으로 진행한다.

하지만 이들 사이에는 분명 보편적인 이유가 존재하며, 이 글에서는 의도적으로 case split 없이 증명한다.

결론부터 말하면 $(K_v, +)$는 국소 콤펙트 아벨군이며, 이에 따라 유일한 평행이동 불변 측도가 양의 상수배를 제외하고 유일하게 존재한다. 이에 따라 강제되는 절댓값이 곧 표준적인 절댓값이다.

앞으로는 우선 다음 사실들을 보이도록 한다.

1. 수체의 $K$의 자리 $v$에 대한 완비화 $K_v$는 국소 콤팩트이다. 
2. $v$에 해당하는 동치류 중에, $(K_v, +)$의 평행이동 불변 측도와 양립하는 절댓값은 유일하다.

### 1. $K_v$의 국소 콤팩트성

완비화 $K_v$가 국소 콤팩트라는 사실을 분류없이 보이기 위해 우리는 **대수적 엔트로피(algebraic entropy)** 라는 개념을 이용한다. 유한 부분군을 쓴 초기 정의([Weiss, 1975](https://doi.org/10.1007/BF01762672))를 임의의 아벨군 위 유한 부분집합으로 확장한 [Peters (1979)](https://doi.org/10.1016/S0001-8708(79)80007-9)의 정의를 따른다.

> **Definition**<br>
> 아벨군 $G$, 자기준동형 $T : G \to G$, 그리고 공집합이 아닌 유한 부분집합 $D \subseteq G$에 대하여
>
> $$S_n(T, D) := D + TD + \dots + T^{n-1}D \qquad (n \ge 1)$$
>
> 라 두자. $D$에 대한 $T$의 엔트로피와 $T$의 **대수적 엔트로피(algebraic entropy)**를 각각 다음과 같이 정의한다.
>
> $$H(T, D) := \lim_{n \to \infty} \frac{1}{n} \log \# S_n(T, D), \qquad h_{\mathrm{alg}}(T) := \sup_D H(T, D)$$

$H(T, D)$ 자체는 유한하며, $h\_{\mathrm{alg}}(T)$는 $[0, +\infty]$에서 잘 정의된다.

> **Proposition 1**<br>
> 임의의 아벨군 $G$, 자기준동형 $T : G \to G$, 공집합이 아닌 유한 부분집합 $D \subseteq G$에 대하여 극한 $H(T, D)$는 $[0, \log \#D]$에서 항상 존재한다.

<details markdown="1">
<summary> proof.
</summary>

수열 $a_n := \log \#S_n(T, D)$의 준가법성을 확인하고 [Fekete 보조정리](https://en.wikipedia.org/wiki/Fekete%27s_lemma)를 적용한다.

임의의 $n, m \ge 1$에 대해

$$S_{n+m}(T, D) = S_n(T, D) + T^n S_m(T, D)$$

이므로 $\#S_{n+m}(T, D) \le \#S_n(T, D) \cdot \#(T^n S_m(T, D)) \le \#S_n(T, D) \cdot \#S_m(T, D)$이다. 양변에 로그를 취하면

$$a_{n+m} \le a_n + a_m$$

을 얻으므로, [Fekete 보조정리](https://en.wikipedia.org/wiki/Fekete%27s_lemma)에 의해 극한 $H(T, D) = \lim\_{n \to \infty} \frac{a_n}{n}$이 존재한다. 또한 $1 \le \#S_n(T, D) \le (\#D)^n$이므로 $0 \le H(T, D) \le \log \#D$이다. $\blacksquare$

</details>

$K_v$가 국소컴팩트임을 보이는 과정은 대략 다음과 같다.
1. $K$가 수체이기 때문에, 원소의 곱이 주는 작용의 엔트로피는 유한하다.
2. ,,


> **Theorem 3**<br>
> 수체 $K$의 임의의 자리 $v$에 대하여, 완비화 $K_v$는 국소 콤팩트다.

<details markdown="1">
<summary> proof.
</summary>

자리 $v$의 대표원 $\lvert \cdot \rvert_v$를 하나 택해, $K_v$의 원점에 콤팩트 근방이 존재함을 보인다.

$v$가 nontrivial이므로 $0 < \lvert t \rvert_v < 1$인 원소 $t \in K$를 고를 수 있다. 곱셈사상

$$T_t : K \longrightarrow K, \qquad x \longmapsto tx$$

를 생각하자.
- $K$는 유한차원 $\mathbb{Q}$-벡터공간이고 $T_t$는 $\mathbb{Q}$-선형이므로 Proposition 2에 의해 $h\_{\mathrm{alg}}(T_t) < \infty$이다.
- $t \neq 0$이므로 $T_t$는 단사이고, $d_v(T_t x, T_t y) = \lvert t \rvert_v \, d_v(x, y)$ ($0 < \lvert t \rvert_v < 1$)이므로 Proposition 3에 의해 $K$의 모든 유계집합은 전유계다.

특히 $B_K := \lbrace x \in K \mid \lvert x \rvert_v \le 1 \rbrace$가 전유계이므로, 완비 거리공간 $K_v$에서의 폐포 $\overline{B_K}$는 완비이면서 전유계, 즉 콤팩트다. 또한 $K$가 $K_v$에서 조밀하므로 열린 단위공 $\lbrace x \in K_v \mid \lvert x \rvert_v < 1 \rbrace$은 $\overline{B_K}$에 포함된다. 따라서 $\overline{B_K}$는 $0 \in K_v$의 콤팩트 근방이며, 평행이동 불변성에 의해 $K_v$는 국소 콤팩트다. $\blacksquare$

</details>

> **Proposition 2**<br>
> 유한차원 $\mathbb{Q}$-벡터공간 $V$와 $\mathbb{Q}$-선형 자기준동형 $T : V \to V$에 대하여 $h\_{\mathrm{alg}}(T) < \infty$이다.

<details markdown="1">
<summary> proof.
</summary>

$D$에 무관한 상수 $R$을 잡아 모든 유한 부분집합 $D \subseteq V$에 대해 $H(T, D) \le d \log R$임을 보인다.

$V \cong \mathbb{Q}^d$로 동일시하고 $T = \frac{1}{q} A$ ($A \in M_d(\mathbb{Z})$, $q \in \mathbb{N}$)로 쓰자. 임의의 공집합이 아닌 유한 부분집합 $D \subseteq \mathbb{Q}^d$에 대해, 원소들의 공통분모 $M \in \mathbb{N}$을 곱한 $MD \subseteq \mathbb{Z}^d$는 $S_n(T, MD) = M \cdot S_n(T, D)$를 만족해 원소 개수가 같으므로, 처음부터 $D \subseteq \mathbb{Z}^d$라 가정해도 무방하다.

벡터 노름 $\lVert x \rVert\_\infty := \max\_{1 \le r \le d} \lvert x_r \rvert$와 행합 연산자 노름 $\lVert A \rVert\_\infty := \max\_{1 \le r \le d} \sum\_{s=1}^d \lvert A\_{rs} \rvert$를 두고,

$$R := \max\bigl(q, \|A\|_\infty\bigr) \ge 1, \qquad H_D := \max_{x \in D} \|x\|_\infty$$

라 놓자. 그러면

$$q^{n-1} S_n(T, D) = \sum_{i=0}^{n-1} q^{n-1-i} A^i D \subseteq \mathbb{Z}^d$$

의 임의의 원소 $y = \sum_{i=0}^{n-1} q^{n-1-i} A^i x_i$ ($x_i \in D$)는

$$\|y\|_\infty \le \sum_{i=0}^{n-1} q^{n-1-i} \|A\|_\infty^i \|x_i\|_\infty \le n H_D R^{n-1}$$

을 만족한다. 즉 $q^{n-1} S_n(T, D)$는 반경 $n H_D R^{n-1}$인 상자 안의 정수 격자점들에 포함되므로

$$\# S_n(T, D) = \#\bigl(q^{n-1} S_n(T, D)\bigr) \le \bigl(2 n H_D R^{n-1} + 1\bigr)^d$$

이다. 양변에 로그를 취하고 $n$으로 나눈 뒤 $n \to \infty$를 보내면 $D$에 의존하는 $H_D$ 항이 사라져 $H(T, D) \le d \log R$을 얻는다. $R$은 $D$와 무관하므로

$$h_{\mathrm{alg}}(T) = \sup_D H(T, D) \le d \log R < \infty$$

이다. $\blacksquare$

</details>

> **Proposition 3**<br>
> 평행이동 불변 거리 $d$를 갖는 아벨군 $G$ 위의 단사 자기준동형 $T : G \to G$가 $h\_{\mathrm{alg}}(T) < \infty$이고 어떤 $0 < c < 1$에 대해 $d(Tx, Ty) \le c\, d(x, y)$ ($\forall x, y \in G$)를 만족하면, $G$의 모든 유계집합은 전유계다.

<details markdown="1">
<summary> proof.
</summary>

유계집합 $B \subseteq G$와 $\varepsilon > 0$을 고정하고, $B$ 안의 임의의 유한 $\varepsilon$-분리집합 $D$ (즉 $x \neq y \in D \implies d(x, y) \ge \varepsilon$)의 원소 개수가 균일한 상계로 묶임을 보인다.

먼저 $0 < c < 1$이므로

$$\frac{c^m}{1 - c^m} \operatorname{diam}(B) < \varepsilon$$

을 만족하는 자연수 $m$을 선택하자.

**Step 1.** 사상

$$\begin{aligned}
D^n &\longrightarrow S_n(T^m, D) \\
(x_0, \dots, x_{n-1}) &\longmapsto \sum_{i=0}^{n-1} T^{mi} x_i
\end{aligned}$$

가 bijection임을 보인다. 전사성은 정의로부터 자명하다. 만약 서로 다른 두 튜플 $(x_i), (y_i) \in D^n$이 같은 합을 준다면, $x_k \neq y_k$인 가장 작은 첨자 $k$에 대해

$$T^{mk}\left((x_k - y_k) + \sum_{j=1}^{n-1-k} T^{mj}(x_{k+j} - y_{k+j})\right) = 0$$

이다. $T$가 단사이므로 괄호 안이 $0$이고, 평행이동 불변성과 삼각부등식, 수축성을 적용하면

$$\begin{aligned}
d(x_k, y_k) &= d\left(\sum_{j=1}^{n-1-k} T^{mj}(y_{k+j} - x_{k+j}),\; 0\right) \\
&\le \sum_{j=1}^{n-1-k} c^{mj} d(y_{k+j}, x_{k+j}) \\
&\le \frac{c^m}{1 - c^m} \operatorname{diam}(B) < \varepsilon
\end{aligned}$$

이 되어 $D$가 $\varepsilon$-분리집합임에 모순이다. 따라서 $\#S_n(T^m, D) = (\#D)^n$이고, $H(T^m, D) = \log \#D$이다.

**Step 2.** $H(T^m, D) \le m\, h\_{\mathrm{alg}}(T)$임을 보인다. 유한집합 $D' := D \cup \lbrace 0 \rbrace$를 잡으면 $0 \in D'$이므로 $S_n(T^m, D) \subseteq S_n(T^m, D') \subseteq S\_{mn}(T, D')$이다. 따라서

$$H(T^m, D) \le \lim_{n \to \infty} \frac{1}{n} \log \# S_{mn}(T, D') = m\, H(T, D') \le m\, h_{\mathrm{alg}}(T)$$

이다.

두 단계를 결합하면 $\log \#D \le m\, h\_{\mathrm{alg}}(T)$, 즉 $\#D \le e^{m\, h\_{\mathrm{alg}}(T)}$이다. 모든 $\varepsilon$-분리집합의 크기가 유한 상계로 균일하게 제한되므로 극대 $\varepsilon$-분리집합 $D\_{\max} \subseteq B$가 존재하고, 극대성에 의해 $\bigcup\_{x \in D\_{\max}} B(x, \varepsilon)$가 $B$를 덮는다. 따라서 $B$는 전유계다. $\blacksquare$

</details>




(...)

### 2. Haar 측도가 강제하는 표준 정규화

Theorem 3에 의해 $(K_v, +)$는 국소 콤팩트 아벨군이므로 Haar 측도 $\mu_v$가 양의 상수배를 제외하고 유일하게 존재하고, 앞서 언급한 부피 변화율 $\Delta_v : K_v \to \mathbb{R}_{\ge 0}$ ($\mu_v(aE) = \Delta_v(a)\, \mu_v(E)$, $\Delta_v(0) := 0$)가 잘 정의된다.

양의 유한 측도를 갖는 집합 $E$에 대해 $\Delta_v(a) = \frac{\mu_v(aE)}{\mu_v(E)}$이므로, Haar 측도 $\mu_v$ 자체에는 양의 상수배의 자유가 남아 있지만 **그 변화율 $\Delta_v$에는 아무런 선택의 자유가 남지 않는다.** 또한 정의로부터 곧바로 승법성 $\Delta_v(ab) = \Delta_v(a)\Delta_v(b)$이 성립한다.

> **Theorem 4**<br>
> 수체 $K$의 자리 $v$와 그 임의의 대표원 $\lvert \cdot \rvert_v$에 대하여, 유일한 양수 $d_v > 0$가 존재하여 모든 $a \in K_v$에 대해
>
> $$\Delta_v(a) = |a|_v^{d_v}$$
>
> 가 성립한다. 특히 대표원을 동치인 $\lvert \cdot \rvert_v^\alpha$ ($\alpha > 0$)로 바꾸어도 $\Delta_v$는 변하지 않는다.

<details markdown="1">
<summary> proof.
</summary>

먼저 닫힌 단위공 $B_v := \lbrace x \in K_v \mid \lvert x \rvert_v \le 1 \rbrace$이 콤팩트이고 $0 < \mu_v(B_v) < \infty$임을 확인한 뒤, $\lvert a \rvert_v < 1 \iff \Delta_v(a) < 1$을 보여 Theorem 1의 $(3) \implies (4)$ 논증을 적용한다.

- **$B_v$의 콤팩트성과 양의 유한 측도:** Theorem 3에 의해 $0 \in K_v$는 콤팩트 근방 $W$를 가지므로 어떤 $\delta > 0$에 대해 $B_v(\delta) := \lbrace x \in K_v \mid \lvert x \rvert_v \le \delta \rbrace \subseteq W$이다. $v$가 nontrivial이므로 $\lvert s \rvert_v > 1/\delta$인 $s \in K_v^\times$를 고르면 $B_v \subseteq s B_v(\delta) \subseteq sW$이다. $B_v$는 콤팩트 집합 $sW$의 닫힌 부분집합이므로 콤팩트다. 또한 $B_v$는 비어 있지 않은 열린 단위공 $U_v := \lbrace x \in K_v \mid \lvert x \rvert_v < 1 \rbrace$을 포함하므로 Haar 측도의 성질에 의해 $0 < \mu_v(U_v) \le \mu_v(B_v) < \infty$이다.
- **$\lvert a \rvert_v \le 1 \implies \Delta_v(a) \le 1$:** $\lvert a \rvert_v \le 1$이면 $a B_v \subseteq B_v$이므로 $\Delta_v(a)\, \mu_v(B_v) = \mu_v(a B_v) \le \mu_v(B_v)$, 즉 $\Delta_v(a) \le 1$이다.
- **$\lvert a \rvert_v < 1 \implies \Delta_v(a) < 1$:** $a = 0$이면 자명하다. $0 < \lvert a \rvert_v < 1$이라 하자. $v$가 nontrivial이므로 $0 < \lvert x_0 \rvert_v < 1$인 $x_0 \in K_v$를 하나 택하고, $\lvert a \rvert_v^n < \lvert x_0 \rvert_v$인 자연수 $n$을 고르자. 그러면 $a^n B_v = \lbrace x \in K_v \mid \lvert x \rvert_v \le \lvert a \rvert_v^n \rbrace$은 닫힌집합이고 $x_0 \in U_v \setminus a^n B_v$이므로, $U_v \setminus a^n B_v$는 $B_v \setminus a^n B_v$에 포함된 비어 있지 않은 열린집합이다. 따라서 $\mu_v(U_v \setminus a^n B_v) > 0$이고,

  $$\Delta_v(a)^n \mu_v(B_v) = \mu_v(a^n B_v) \le \mu_v(B_v) - \mu_v(U_v \setminus a^n B_v) < \mu_v(B_v)$$

  이므로 $\Delta_v(a)^n < 1$, 즉 $\Delta_v(a) < 1$이다.
- **동치 $\lvert a \rvert_v < 1 \iff \Delta_v(a) < 1$:** 역원 $a^{-1}$에 위 결과를 적용하면 $\lvert a \rvert_v > 1 \implies \Delta_v(a) > 1$이고, $\lvert a \rvert_v = 1$이면 $\lvert a \rvert_v \le 1$과 $\lvert a^{-1} \rvert_v \le 1$에서 $\Delta_v(a) = 1$이다. 따라서 모든 $a \in K_v$에 대해 $\lvert a \rvert_v < 1 \iff \Delta_v(a) < 1$이다.

이제 두 승법 함수 $\lvert \cdot \rvert_v$와 $\Delta_v$에 대해 Theorem 1의 $(3) \implies (4)$ 증명(삼각부등식을 사용하지 않고 승법성과 $\mathbb{Q}$의 조밀성만 사용함)을 그대로 적용하면, 유일한 $d_v > 0$가 존재하여 모든 $a \in K_v$에 대해 $\Delta_v(a) = \lvert a \rvert_v^{d_v}$가 성립한다. 마지막으로 대표원을 $\lvert \cdot \rvert_v^\alpha$로 교체해도 $K_v$의 위상과 Haar 측도 $\mu_v$는 변하지 않으므로 $\Delta_v$는 대표원 선택에 무관하다. $\blacksquare$

</details>

---

정리하자면, 같은 위상과 완비화를 주는 절댓값들을 자리 $v$로 묶으며 열렸던 지수의 자유는, 완비화 $K_v$의 국소 콤팩트성과 $(K_v, +)$ 위의 Haar 측도를 거치며 대표원 선택과 무관한 부피 변화율 $\Delta_v$로 다시 유일하게 고정된다. 이때 수론에서 쓰는 표준 정규화의 본질은 국소 콤팩트 덧셈군 위에서 Haar 측도가 강제하는 부피 변화율이다.
