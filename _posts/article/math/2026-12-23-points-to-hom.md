---
layout: post
title: Equations to Ideals, Points to Hom
categories: [article, math]
---

대수기하의 중심에 있는 스킴, 그중에서도 기본 조각인 아핀 스킴을 이해하려면 먼저 어째서 환이 기하적으로 해석될 수 있는지부터 짚어야 한다.

이 글은 다항방정식의 해집합에서 출발해 다음 내용을 순서대로 다룬다.

- 가환환 $R$ 위의 다항방정식 조건들을 다항식환 $P$의 아이디얼 $I$로 일반화한다.
- 임의의 가환 $R$-대수 $A$에 대해, $A$에서의 해집합과 $\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, A)$의 일대일 대응을 보인다.
- $R\text{-}\mathbf{Alg}$에서 해집합과 준동형 집합으로 보내는 두 functor를 구성하고, 둘 사이의 자연동형을 보인다.

이 글에서 모든 환은 단위원을 가지는 것으로 가정하며, $R$은 가환환으로 고정한다.

---

## Equations to Ideals

상당히 자연스러운 곡선 하나에서 시작하자.

$$x^2 + y^2 = 25$$

기본적으로 $x^2 + y^2 - 25$를 정수 계수 다항식환 $\mathbb{Z}[x, y]$의 원소로 생각할 수 있다. 여기서 두 가지 관찰을 해보자.

1. $\mathbb{Z}$뿐 아니라 $\mathbb{Q}, \mathbb{R}, \mathbb{F}_7$에서도 자연스럽게 해집합을 생각할 수 있다.
2. 해집합의 점은 $(x^2 + y^2 - 25)$가 생성하는 아이디얼의 임의의 다항식에 대해서도 여전히 $0$이다.

1번을 생각할 수 있는 근본적인 이유는 우리가 '대입'을 자연스럽게 떠올릴 수 있기 때문이다. 예를 들어 $x^2 + y^2 - 25$에 $(x, y) \mapsto (10.3, 4.5) \in \mathbb{R}^2$를 대입하면 $10.3^2 + 4.5^2 - 25 = 101.34 \in \mathbb{R}$처럼 그 결과가 $\mathbb{R}$에 놓인다고 기대할 수 있다.

이러한 대입은 변수 간의 곱, 항들의 합, 그리고 계수의 스칼라곱(상수항은 $c \cdot 1$)을 요구한다. 일반적인 가환환 $R$로 옮겨보면 이는 정확히 가환 $R$-대수가 갖추는 구조다. 실제로 $P := R[x_1, \dots, x_n]$의 다항식 $f = \sum c\_\alpha x^\alpha$와 $a = (a_1, \dots, a_n) \in A^n$에 대해, 가환 $R$-대수 $A$의 스칼라곱으로 $f(a) := \sum c\_\alpha \cdot a^\alpha \in A$ ($a^0 := 1_A$)라 두면 대입이 잘 정의된다.

2번을 생각해보면, 해집합을 아예 다음과 같이 쓸 수도 있다.

$$\{ (a, b) \in \mathbb{Z}^2 \mid \text{for all } f \in (x^2 + y^2 - 25),\; f(a, b) = 0 \}$$

생성원 $x^2 + y^2 - 25$에 어떤 다항식을 곱해도 대입값은 여전히 $0$이기 때문이다. 더 일반적으로 $P$의 여러 방정식 $f_1 = \dots = f_m = 0$을 동시에 만족하는 점은, 이들에 다항식을 곱해 더한 조합 $\sum g_j f_j$에 대해서도 모두 $0$이 된다. 즉 방정식 조건들을 그것이 생성하는 아이디얼 $I \subseteq P$로 바꿔 잡아도 해집합은 변하지 않는다.

이제 두 관찰을 합쳐, 임의의 아이디얼 $I$에 대해 $V_A(I)$를 다음과 같이 정의한다.

> **Definition**<br>
> 가환환 $R$, 다항식환 $P = R[x_1, \dots, x_n]$, $P$의 아이디얼 $I$, 그리고 가환 $R$-대수 $A$에 대하여, $A$에서의 $I$의 해집합을 다음과 같이 정의한다.
>
> $$V_A(I) := \bigl\{ a = (a_1, \dots, a_n) \in A^n \;\big|\; \forall f \in I,\; f(a) = 0 \bigr\}$$

이제 $\mathbb{Z}, \mathbb{Q}, \mathbb{R}, \mathbb{F}_7$ 모두 가환 $\mathbb{Z}$-대수이므로 그대로 $A$ 자리에 넣을 수 있다.

---

## Points to Hom

$a \in V_A(I)$를 대입하는 연산은 $P$의 아이디얼 $I$를 통째로 $0$으로 보낸다. 이 때문에 $V_A(I)$의 점들은 몫 $R$-대수 $P/I$에서 $A$로 가는 준동형으로 다시 읽을 수 있다.

> **Theorem 1**<br>
> 가환환 $R$, 다항식환 $P = R[x_1, \dots, x_n]$, $P$의 아이디얼 $I$, 그리고 canonical projection $\pi : P \to P/I$가 주어졌다고 하자. 임의의 가환 $R$-대수 $A$에 대하여, 다음 사상은 bijection이다.
>
> $$\begin{aligned}
> \Phi_A : \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, A) &\longrightarrow V_A(I) \\
> \phi &\longmapsto \bigl((\phi \circ \pi)(x_1), \dots, (\phi \circ \pi)(x_n)\bigr)
> \end{aligned}$$

<details markdown="1">
<summary> proof.
</summary>

중간 집합

$$H_I := \bigl\{\tilde{\phi} \in \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P, A) \;\big|\; I \subseteq \ker(\tilde{\phi})\bigr\}$$

를 두고, $\Phi_A$를 다음 두 bijection의 합성으로 분해해 보인다.

$$\operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, A) \;\xrightarrow{\;\pi^*\;}\; H_I \;\xrightarrow{\;\alpha\;}\; V_A(I)$$

여기서 $\pi^* := (- \circ \pi)$, $\alpha(\tilde{\phi}) := (\tilde{\phi}(x_1), \dots, \tilde{\phi}(x_n))$이다.

**Step 1.** $\pi^*$가 bijection임을 보인다.

$$\begin{array}{ccc}
P & \xrightarrow{\;\;\pi\;\;} & P/I \\
& \searrow_{\tilde{\phi}} & \Big\downarrow{\scriptstyle \exists!\,\phi} \\
& & A
\end{array}$$

- **Well-defined:** 임의의 $\phi : P/I \to A$에 대해 $I = \ker(\pi) \subseteq \ker(\phi \circ \pi) = \ker(\pi^{\*}(\phi))$이므로 $\pi^{\*}(\phi) \in H_I$이다.
- **Bijective:** 임의의 $\tilde{\phi} \in H_I$는 $I \subseteq \ker(\tilde{\phi})$를 만족하므로, 몫 $R$-대수의 보편성질에 의해 $\pi^*(\phi) = \phi \circ \pi = \tilde{\phi}$인 $R$-대수 준동형 $\phi : P/I \to A$가 유일하게 존재한다.

**Step 2.** $\alpha$가 bijection임을 보인다.

- **$\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P, A) \cong A^n$:** 다항식환 $P = R[x_1, \dots, x_n]$의 보편성질에 의해, 임의의 $a = (a_1, \dots, a_n) \in A^n$에 대하여 $\tilde{\phi}(x_i) = a_i$를 만족하는 $R$-대수 준동형 $\tilde{\phi} : P \to A$는 대입 사상 $\operatorname{ev}_a$로 유일하게 결정된다. 따라서 $\tilde{\phi} \mapsto (\tilde{\phi}(x_1), \dots, \tilde{\phi}(x_n))$은 bijection이다.
- **$H_I \cong V_A(I)$:** $\tilde{\phi} = \operatorname{ev}_a$이므로, $\tilde{\phi} \in H_I$ 조건은 아래처럼 $a \in V_A(I)$와 정확히 동치다.

  $$I \subseteq \ker(\operatorname{ev}_a) \iff (\forall f \in I,\; f(a) = 0) \iff a \in V_A(I)$$

  따라서 $H_I$로 제한한 사상 $\alpha : H_I \to V_A(I)$ 역시 bijection이다.

$\Phi_A = \alpha \circ \pi^*$는 두 bijection의 합성이므로 bijection이다. $\blacksquare$

</details>

개인적으로는 중간 집합

$$H_I := \bigl\{\tilde{\phi} \in \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P, A) \;\big|\; I \subseteq \ker(\tilde{\phi})\bigr\}$$

를 두고 양쪽과의 동형을 각각 보는 편이 가장 직관적이다. 왼쪽($\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, A) \cong H_I$)은 몫 대수의 보편성질에서, 오른쪽($H_I \cong V_A(I)$)은 각 점 $a \in A^n$을 대입 사상 $\operatorname{ev}_a : P \to A$ ($f \mapsto f(a)$)로 대응시키는 다항식환의 보편성질에 $I \subseteq \ker$ 조건을 건 제한에서 그대로 나온다.

앞의 $x^2 + y^2 = 25$ 예시에서 $P = \mathbb{Z}[x, y]$, $I = (x^2 + y^2 - 25)$, $A = \mathbb{Z}$인 경우를 $H_I$ 관점으로 보자. 점 $(3, 4) \in V\_{\mathbb{Z}}(I)$의 대입 사상 $\operatorname{ev}\_{(3, 4)} : P \to \mathbb{Z}$는 생성원 $x^2 + y^2 - 25$를 $3^2 + 4^2 - 25 = 0$으로 보낸다. 따라서 $I \subseteq \ker(\operatorname{ev}\_{(3, 4)})$, 즉 $\operatorname{ev}\_{(3, 4)} \in H_I$이며, $\operatorname{Hom}\_{\mathbb{Z}\text{-}\mathbf{Alg}}(P/I, \mathbb{Z}) \cong H_I$에 의해 $P/I \to \mathbb{Z}$ 준동형 하나에 정확히 대응된다.

반면 $(1, 1)$의 대입 사상 $\operatorname{ev}\_{(1, 1)} : P \to \mathbb{Z}$는 $P \to \mathbb{Z}$ 준동형 자체는 되지만, $\operatorname{ev}\_{(1, 1)}(x^2 + y^2 - 25) = 1^2 + 1^2 - 25 = -23 \neq 0$이다. 따라서 $I \not\subseteq \ker(\operatorname{ev}\_{(1, 1)})$이므로 $\operatorname{ev}\_{(1, 1)} \notin H_I$이고, $P/I \to \mathbb{Z}$ 준동형에 대응될 수 없다.

---

## Natural Isomorphism

앞 절에서는 고정된 가환 $R$-대수 $A$ 하나에 대해 해집합을 준동형 집합으로 바꿔 볼 수 있음을 확인했다.

다만 여기서 한 걸음 더 나가면 더 중요한 사실이 보인다. $A$를 고정해두지 않고, $R$-대수 준동형 $\varphi : A \to B$를 따라 $A$를 다른 가환 $R$-대수 $B$로 바꿀 때 양쪽 집합이 함께 움직인다는 점이다.

가환 $R$-대수들과 $R$-대수 준동형들의 범주를 $R\text{-}\mathbf{Alg}$라 하자. 이제 $R\text{-}\mathbf{Alg}$에서 $\mathbf{Set}$으로 가는 두 개의 functor를 정의한다.

첫째는 해집합 functor $V\_{(-)}(I) : R\text{-}\mathbf{Alg} \to \mathbf{Set}$이다.
- 각 object $A$를 해집합 $V_A(I)$로 보낸다.
- 각 morphism $\varphi : A \to B$에 대해, 각 좌표에 $\varphi$를 적용하는 사상을 대응시킨다.

$$\begin{aligned}
V_\varphi(I) : V_A(I) &\longrightarrow V_B(I) \\
(a_1, \dots, a_n) &\longmapsto \bigl(\varphi(a_1), \dots, \varphi(a_n)\bigr)
\end{aligned}$$

<details markdown="1">
<summary> proof.
</summary>

$V_\varphi(I)$가 잘 정의됨과 $V\_{(-)}(I)$의 functoriality를 확인한다.

- **Well-defined:** $a = (a_1, \dots, a_n) \in V_A(I)$에 대해 $b := (\varphi(a_1), \dots, \varphi(a_n)) \in B^n$이라 두자. 합성 $\varphi \circ \operatorname{ev}_a : P \to B$는 $x_i \mapsto \varphi(a_i)$인 $R$-대수 준동형이므로 다항식환 $P$의 보편성질에 의해 $\varphi \circ \operatorname{ev}_a = \operatorname{ev}_b$이다. 따라서

  $$I \subseteq \ker(\operatorname{ev}_a) \subseteq \ker(\varphi \circ \operatorname{ev}_a) = \ker(\operatorname{ev}_b)$$

  이므로 $V_\varphi(I)(a) = b \in V_B(I)$이다.
- **Functoriality:** 성분별 적용이므로 $V\_{\operatorname{id}\_A}(I) = \operatorname{id}\_{V\_A(I)}$이고, $\psi : B \to C$에 대해 $V\_{\psi \circ \varphi}(I) = V\_\psi(I) \circ V\_\varphi(I)$이다. $\blacksquare$

</details>

둘째는 준동형 functor $\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, -) : R\text{-}\mathbf{Alg} \to \mathbf{Set}$이다.
- 각 object $A$를 $\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, A)$로 보낸다.
- 각 morphism $\varphi : A \to B$에 대해 $\varphi_* := (\varphi \circ -)$를 대응시킨다.

$$\begin{aligned}
\varphi_* : \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, A) &\longrightarrow \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, B) \\
\phi &\longmapsto \varphi \circ \phi
\end{aligned}$$

함수의 합성이 항등원과 결합법칙을 만족하므로 이 역시 functor다.

이제 Theorem 1에서 각 $A$마다 얻었던 일대일 대응 $\Phi_A$들을 모아두면, 이것이 단순한 집합 대응의 모음이 아니라 두 functor 사이의 자연동형을 이룬다.

> **Theorem 2**<br>
> 가환환 $R$, 다항식환 $P = R[x_1, \dots, x_n]$, 그리고 $P$의 아이디얼 $I$에 대하여, 사상족 $\Phi = (\Phi_A)\_{A \in R\text{-}\mathbf{Alg}}$는 두 functor 사이의 자연동형이다.
>
> $$\Phi : \operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, -) \xrightarrow{\;\sim\;} V_{(-)}(I)$$

<details markdown="1">
<summary> proof.
</summary>

Theorem 1의 분해 $\Phi_A = \alpha_A \circ \pi^{\*}_A$를 functor 수준으로 올려, $\Phi$를 두 자연동형의 합성으로 보인다.

먼저 각 $A \in R\text{-}\mathbf{Alg}$에 대해 중간 집합 $H_I(A) := \lbrace \tilde{\phi} \in \operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P, A) \mid I \subseteq \ker(\tilde{\phi}) \rbrace$를 두고, morphism $\varphi : A \to B$에 대해 $\varphi\_\* := (\varphi \circ -)$로 대응시키자. 임의의 $\tilde{\phi} \in H_I(A)$에 대해 $I \subseteq \ker(\tilde{\phi}) \subseteq \ker(\varphi \circ \tilde{\phi})$이므로 $\varphi\_\*(\tilde{\phi}) \in H_I(B)$가 되어, $H_I(-) : R\text{-}\mathbf{Alg} \to \mathbf{Set}$은 $\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P, -)$의 subfunctor가 된다.

이제 임의의 $\varphi : A \to B$에 대해 아래 두 사각형이 각각 가환함을 보이면 충분하다.

$$\begin{array}{ccccc}
\operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, A) & \xrightarrow{\;\;\pi^*_A\;\;} & H_I(A) & \xrightarrow{\;\;\alpha_A\;\;} & V_A(I) \\
\Big\downarrow{\scriptstyle \varphi_*} & & \Big\downarrow{\scriptstyle \varphi_*} & & \Big\downarrow{\scriptstyle V_\varphi(I)} \\
\operatorname{Hom}_{R\text{-}\mathbf{Alg}}(P/I, B) & \xrightarrow{\;\;\pi^*_B\;\;} & H_I(B) & \xrightarrow{\;\;\alpha_B\;\;} & V_B(I)
\end{array}$$

- **왼쪽 사각형 ($\pi^{\*}$의 naturality):** 임의의 $\phi \in \operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, A)$에 대해

  $$(\varphi_* \circ \pi^*_A)(\phi) = \varphi \circ (\phi \circ \pi) = (\varphi \circ \phi) \circ \pi = (\pi^*_B \circ \varphi_*)(\phi)$$

  이므로 합성의 결합법칙에 의해 가환한다.
- **오른쪽 사각형 ($\alpha$의 naturality):** 임의의 $\tilde{\phi} \in H_I(A)$에 대해 $(V\_\varphi(I) \circ \alpha\_A)(\tilde{\phi})$와 $(\alpha\_B \circ \varphi\_\*)(\tilde{\phi})$의 $i$번째 성분은 모두 $\varphi(\tilde{\phi}(x_i)) = (\varphi \circ \tilde{\phi})(x_i)$로 일치하므로 가환한다.

두 사각형이 모두 가환하므로 합성 $\Phi = \alpha \circ \pi^{\*}$는 자연변환이며, Theorem 1에서 모든 $\Phi_A$가 bijection임을 보였으므로 자연동형이다. $\blacksquare$

</details>

앞의 예시에서 $\mathbb{Z} \hookrightarrow \mathbb{Q}$나 $\mathbb{Z} \to \mathbb{F}_7$를 따라 $x^2 + y^2 = 25$의 정수해를 유리수해나 $\mathbb{F}_7$ 위의 해로 옮기는 연산은 $\operatorname{Hom}\_{\mathbb{Z}\text{-}\mathbf{Alg}}(\mathbb{Z}[x, y]/(x^2 + y^2 - 25), -)$ 쪽의 사상 합성과 완전히 같다.

---

정리하자면, 아이디얼 $I$가 정의하는 해집합 functor $V\_{(-)}(I)$를 다루는 것은 결국 $\operatorname{Hom}\_{R\text{-}\mathbf{Alg}}(P/I, -)$를 다루는 것과 같다. 즉, 몫 대수 $P/I$ 하나가 이 $\operatorname{Hom}$ functor를 통해 기하적 정보를 완전히 담고 있다.
