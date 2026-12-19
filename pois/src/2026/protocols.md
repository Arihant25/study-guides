desc: The protocol half of the POIS 2026 end-sem problem set, taught and solved. Oblivious transfer, arithmetic circuits, multi-party computation, Byzantine agreement, proof of work and selfish mining.
lead: How can people work together when they do not trust each other? This page solves questions 1 to 7 and 29 to 32 of Problem Set 4.

On the earlier pages the danger was a stranger who listens in. Here it can be the other person himself. Suppose some friends want to know their average salary, but nobody wants to tell his own. Or suppose many people keep one common account book, and some of them may be cheats.

The four sections have one such problem each, and you can read them in any order. Only [[4.1]] and [[4.2]] are connected, because the last question of 4.2 uses the tool from 4.1.

Read about splitting a secret in [[3.4]] and [[3.5]] before you start [[4.2]]. The quantum questions 8 to 28 of this set are on [[quantum|the next page]].

{{times}}

## 4.1 Oblivious transfer {#ot 90}

### In simple words

A library has $n$ books behind the counter. You want to read one of them, but you do not want the librarian to know which. The librarian wants to be sure that you read only one. **Oblivious transfer** (OT) does this for messages. "Oblivious" means "not knowing". The sender does not know what you took, and you do not know what was in the others.

It sounds impossible, but it can be built from public keys. Here we do not look inside. We take OT as a ready-made box and use it.

"1-out-of-$n$" means that you get one message out of $n$. The smallest version is 1-out-of-2. The sender has two messages, and you choose the first or the second with a bit 0 or 1.

**Malicious** means a person who breaks the rules on purpose, in any way he likes.

A sender has several messages, and a receiver wants one of them. In **oblivious transfer** (OT), the receiver gets the one it picked and nothing about the others. The sender does not find out which one was picked.

::: game 1-out-of-n oblivious transfer | Sender | Receiver
C: Has messages $m_0,\dots,m_{n-1}$.
A: Has an index $i$.
... The protocol runs.
C: Learns nothing about $i$.
A: Learns $m_i$, and nothing about the other messages.
:::

Either side may be the cheater, so a security proof needs one part for each side.

**Why it matters.** OT is enough to build secure computation of any function. [[PS4.7]] shows the first step.

**Precomputing.** OT is slow because it needs public-key operations. [[PS4.1]] does the slow part in advance on random values and corrects the result later with XORs.

::: q PS4.1 | Online-offline OT, correctness | count | easy
The sender has $m_0,\dots,m_{n-1}\in\bits^\ell$ and the receiver wants $m_i$. Beforehand the sender got uniform $(x_0,\dots,x_{n-1})$ and the receiver got $(j,x_j)$ for a random $j\in\Z_n$. The receiver sends $\Delta=j-i\in\Z_n$. The sender replies with $c_u=m_u\oplus x_{(u+\Delta)\,\mathrm{mod}\,n}$ for all $u$. The receiver outputs $c_i\oplus x_j$. Show that an honest run gives $m_i$.
== ask
The work is split into two phases. At night, when there is time, the sender receives a list of random pads and the receiver receives **one** of those pads. In the morning the receiver decides which message he wants, and one short exchange is enough. Show that he gets the right message.
== use
Put $u=i$ into the sender's formula.
== idea
The receiver holds pad number $j$ and wants message number $i$. So the sender has to lock message $i$ with pad $j$. He cannot simply ask for that, because then the sender would come to know $i$.

What he does is to tell the sender how far the pads must be **shifted**, which is $\Delta=j-i$. The sender moves the whole list of pads by $\Delta$ and locks every message with the pad that is now in its place.

As an example take $n=4$, and let the receiver have pad 1 and want message 3. The shift is $1-3=-2$, which is the same as 2 when you count round and round with 4. Message 3 is then locked with pad $3+2=5$, which is pad 1 after going round. That is the one he has.

In the proof this becomes a single line. Message $i$ is locked with pad $i+\Delta=i+j-i=j$, and XORing the same pad twice removes it.
== write
- By definition $c_i=m_i\oplus x_{(i+\Delta)\,\mathrm{mod}\,n}$.
- $\Delta=j-i$, so $(i+\Delta)\bmod n=(i+j-i)\bmod n=j$.
- So $c_i=m_i\oplus x_j$.
- The receiver computes $c_i\oplus x_j=m_i\oplus x_j\oplus x_j=m_i$.
== note
Example with $n=4$, $i=3$ and $j=1$. Then $\Delta=1-3=-2\equiv 2$. Message 3 is masked with pad number $(3+2)\bmod 4=1$, which is the pad that the receiver has.
:::

::: q PS4.2 | Online-offline OT, security | count | medium
For the protocol of Problem 1 prove that (a) a possibly malicious sender learns nothing about $i$, and (b) a possibly malicious receiver learns nothing about any $m_u$ with $u\ne i$, where $i=j-\Delta\in\Z_n$ is the index determined by the receiver's choice of $\Delta$.
== ask
Show that the protocol above is safe even against cheaters. (a) The sender cannot find out which message was wanted. (b) The receiver learns nothing about the other messages.
== use
Both parts are the masking fact from [[B.2]], once mod $n$ and once with XOR.
== idea
**(a)** The sender sees only one number, the shift $\Delta=j-i$. And $j$ is a random pad number that he does not know. So the shift is random for him. If he sees "2", it could be $j=1,i=3$, or $j=2,i=0$, or $j=3,i=1$, and so on. For each wanted message there is exactly one $j$ that fits. So he cannot say anything about $i$.

**(b)** Every message is locked with a different pad. The receiver has just one pad. The other pads are random strings that he has never seen. So for him the other messages are locked with a one-time pad, and those are perfectly secret.

What if he lies about the shift? Then a different message gets locked with his pad. But it is still only one message. He cannot get a second one, whatever he sends.

Both parts use the masking fact from [[B.2]]. Something secret plus something random and unknown looks random.
== write
**(a)**

- The only thing the sender receives is $\Delta=j-i\bmod n$.
- $j$ is uniform in $\Z_n$, and the sender knows nothing about it.
- For every $i$ and every value $\delta$, $\Pr[\Delta=\delta]=\Pr[j=\delta+i]=\frac1n$.
- This does not depend on $i$. So $\Delta$ is independent of $i$, whatever the sender does.

**(b)**

- A malicious receiver may send any $\Delta\in\Z_n$. It already has $j$, so this fixes $i=j-\Delta$.
- For $u\ne i$, the sender's value is $c_u=m_u\oplus x_{(u+\Delta)\,\mathrm{mod}\,n}$. Here $u+\Delta\ne i+\Delta=j$, so the pad is **not** $x_j$.
- For different $u$ the indices $u+\Delta$ are different. So the $n-1$ messages $m_u$ with $u\ne i$ are masked with $n-1$ different pads.
- Those pads are uniform, independent, and independent of $(j,x_j)$ and of $\Delta$. The receiver knows only $x_j$.
- So the $c_u$ with $u\ne i$ are uniform and independent of the messages. They are one-time pads, so the receiver learns nothing about $m_u$ for $u\ne i$.
:::

::: q PS4.3 | All-but-one OT | explain | medium
The receiver should get all of $m_1,\dots,m_n$ **except** $m_i$, and the sender should not learn $i$. The sender picks a random key $k$ of a CPA-secure cipher and computes $c_j=E(k,m_j)$. They run $n$ independent 1-out-of-2 OTs. In instance $j$ the sender's pair is $(c_j,k)$ and the receiver has a choice bit $b_j$. (a) Explain why the receiver can learn at most $n-1$ messages and why the sender learns nothing about $i$. (b) Generalise it so that the receiver learns at most $n-2$ messages. (Hint: $n$ independent 1-out-of-3 OTs.)
== ask
Now the receiver is supposed to get **all the messages except one**. The sender must not know which one is missing. Understand the method given in the question. Then change it so that two messages are missing.
== use
(b) Make the receiver need two different keys, so that it has to give up two ciphertexts.
== idea
All the messages are locked with the same key $k$. There are $n$ counters. At each counter $j$ you may take **one** of two things, the locked message $j$ or the key $k$.

You need the key, otherwise everything stays locked. So you have to give up a locked message at one counter in order to take the key there. At all the other counters you take the locked messages. In the end you have the key and $n-1$ messages.

**Can you cheat and get all of them?** No. To have all $n$ locked messages you would have to take a message at each counter. Then you have no key.

**Does the sender notice which one is missing?** No. OT hides your choice at each counter.

**(b)** To make two messages go missing, lock every message **twice**, with two different keys $k_1$ and $k_2$. Each counter now offers three things, the locked message, $k_1$ or $k_2$. You need both keys, so you have to give up two locked messages.
== write
**(a)**

- An honest receiver picks the key in instance $i$ and the ciphertext $c_j$ in every other instance. It then decrypts $m_j=D(k,c_j)$ for all $j\ne i$.
- **At most $n-1$ messages.** By the security of OT, the receiver gets exactly one item of each pair.
- If it never takes $k$, it has only ciphertexts. The cipher is CPA-secure, so it learns nothing about any message.
- If it takes $k$ in some instance $i$, it does not get $c_i$, and nothing else depends on $m_i$. So it learns nothing about $m_i$.
- In both cases at least one message stays hidden.
- **The sender learns nothing about $i$.** The index $i$ is used only to set the choice bits $b_j$. OT hides each choice bit from the sender, and nothing else is sent by the receiver.
? CPA security is needed, not just one-time security, because the same key $k$ encrypts $n$ messages.

**(b)**

- The sender picks two independent keys $k_1,k_2$ and computes $c_j=E(k_1,E(k_2,m_j))$ for all $j$.
- They run $n$ independent 1-out-of-3 OTs. In instance $j$ the sender's triple is $(c_j,k_1,k_2)$.
- An honest receiver who wants to skip $i$ and $i'$ takes $k_1$ in instance $i$, $k_2$ in instance $i'$, and $c_j$ everywhere else. It decrypts twice.
- **At most $n-2$ messages.** To read any $m_j$, both keys are needed. If one is missing, that layer of encryption hides everything by CPA security.
- Getting both keys uses up two different instances, because each instance gives only one item. The ciphertexts of those two instances are lost.
- **The sender learns nothing**, since 1-out-of-3 OT hides each choice.
:::

::: q PS4.4 | 1-out-of-n from 1-out-of-2 | reduce | hard
Let $n=2^t$ and let $b_0,\dots,b_{t-1}$ be the bits of the receiver's index $i$. The sender picks uniform keys $k_j[0],k_j[1]$ for $j=0,\dots,t-1$. In OT number $j$ the receiver inputs $b_j$ and gets $k_j[b_j]$. For every index $\ell$ with bits $d_0,\dots,d_{t-1}$, the sender computes $k_\ell=H(k_0[d_0],\dots,k_{t-1}[d_{t-1}])$ and sends $c_\ell=E(k_\ell,m_\ell)$. The receiver computes $\hat k_i=H(k_0[b_0],\dots,k_{t-1}[b_{t-1}])$ and outputs $D(\hat k_i,c_i)$. (a) Show correctness. (b) Show the receiver learns nothing about $m_\ell$ for $\ell\ne i$. Precisely, for $\mathbf m,\mathbf m'$ with $m_i=m_i'$, an adversary that plays the receiver with input $i$ cannot tell which the sender used. $H$ is a random oracle, $(E,D)$ is semantically secure, and the 1-out-of-2 OT is secure.
== ask
You have only the small box, which gives 1 message out of 2. Build a big one that gives 1 message out of $n$, and use the small box only $\log_2n$ times. Show that it works, and that the receiver cannot read any other message.
== use
Any $\ell\ne i$ differs from $i$ in at least one bit. So at least one key needed for $k_\ell$ is missing. A random oracle gives nothing to someone who cannot supply the full input.
== idea
Take $n=8$, so that the messages are numbered from 0 to 7, or from 000 to 111 in three bits. Now think of a lock with three levers, each of which can be up or down. For every lever the sender makes two keys, one for "0" and one for "1". Message number 101 is locked with the key for "lever 1 at 1", the key for "lever 2 at 0" and the key for "lever 3 at 1", mixed together by the hash $H$.

If the receiver wants message 101, he uses the small box once for each lever and takes the key for 1, then the one for 0, then the one for 1. With these three keys he can open message 101.

He cannot open any other message. Its number differs from 101 in at least one lever, and for that lever he has the wrong key. Having two right keys out of three does not help him either. The hash gives a completely unrelated value unless every part of its input is right. The sender, for his part, does not find out which message was opened, as the small box hides every choice.

The proof goes through a chain of "games". In each game we change one thing that the receiver cannot notice, until all the other messages have been swapped for something else. If he cannot notice even that, then he knew nothing about them. This is the hybrid argument from [[B.6]].
== write
**(a)**

- For $\ell=i$ we have $d_j=b_j$ for every $j$. So $k_i=H(k_0[b_0],\dots,k_{t-1}[b_{t-1}])=\hat k_i$.
- Therefore $\hat m=D(\hat k_i,c_i)=D(k_i,E(k_i,m_i))=m_i$.

**(b)**

We change the sender's side in steps, so that each step is invisible to the adversary.

- **Game 0.** The real protocol with input $\mathbf m$.
- **Game 1.** Replace each 1-out-of-2 OT by an ideal one, in which the receiver gets exactly $k_j[b_j]$ and nothing about $k_j[1-b_j]$. The change is negligible because the OT is secure.
- Now the $t$ keys $k_j[1-b_j]$ are uniform and completely unknown to the adversary.
- **Game 2.** For every $\ell\ne i$, replace $k_\ell$ by an independent uniform key.
- The adversary notices only if it asks the random oracle for the exact input that gives some $k_\ell$ with $\ell\ne i$. That input contains at least one unknown key $k_j[1-b_j]$.
? If $\ell\ne i$, some bit $d_j$ differs from $b_j$, so $d_j=1-b_j$.
- A query contains a given unknown key with probability at most $\frac1{|\mathcal K|}$. With $Q$ queries and $t$ unknown keys, the chance is at most $\frac{tQ}{|\mathcal K|}$, which is negligible.
? Different $\ell$ give different inputs to $H$ (unless $k_j[0]=k_j[1]$ for some $j$, which is also negligible). So the values $k_\ell$ are independent.
- **Game 3.** For each $\ell\ne i$, one after another, replace $c_\ell=E(k_\ell,m_\ell)$ by $E(k_\ell,m_\ell')$. Each $k_\ell$ is a uniform key that is used once, so each replacement is invisible by semantic security. There are $n-1$ replacements.
- For $\ell=i$ nothing changes, because $m_i=m_i'$.
- Now undo Games 2 and 1 in the same way. The result is the real protocol with input $\mathbf m'$.
- The total difference is at most $2\varepsilon_{\text{OT}}+\frac{2tQ}{|\mathcal K|}+(n-1)\varepsilon_{\text{cipher}}$ plus negligible terms. So the adversary cannot tell $\mathbf m$ from $\mathbf m'$.
== note
Here $n$ must be polynomial, since the sender sends $n$ ciphertexts. What is saved is OTs, $\log_2n$ of them instead of about $n$.
:::

## 4.2 Computing with circuits {#mpc 70}

### In simple words

Five friends want to know their average salary, but nobody wants to reveal his own. **Multi-party computation** (MPC) makes this possible. Everybody cuts his number into random pieces and gives the pieces to the others. They calculate with the pieces, and only the final result is put together. [[3.5]] shows how that works for two people.

For this the function has to be written using only plus and times. Such a recipe is called an **arithmetic circuit**. A "gate" is one step in it, one addition or one multiplication. You cannot use an "if" or a loop.

Adding is free, since everyone adds the pieces he has. Multiplying costs messages. So the questions below ask for recipes with few multiplications.

The main trick is to write "yes or no" as a number, 1 for yes and 0 for no. Then we have to find a polynomial that gives 1 or 0 at the right places.

In **multi-party computation** (MPC), several people compute a function of their secret inputs and learn only the result. The usual method writes the function as an **arithmetic circuit** over $\Z_q$, made of addition and multiplication gates. The people work through it on shares.

On shares, additions are free, because everyone adds locally. Multiplying by a public constant is free as well. Each multiplication of two shared values needs communication. So a good circuit has **few multiplication gates**. See [[Q2.16]] for how both gates work.

::: q PS4.5 | Majority as an arithmetic circuit | explain | medium bank:easy
For odd $n$, the majority function takes $x_1,\dots,x_n\in\bits$ and outputs 1 if most of them are 1, and 0 otherwise. Implement it as an arithmetic circuit over $\Z_q$ for a prime $q>n$, with just $n-1$ multiplication gates and $O(n)$ addition gates. (Hint: polynomial interpolation.)
== ask
$n$ people vote 0 or 1. Compute whether the 1s are in the majority, using only plus and times, with at most $n-1$ multiplications.
== use
The sum $s=x_1+\dots+x_n$ is a number from 0 to $n$. Find a polynomial with the right value at each of these $n+1$ points.
== idea
**Step 1.** Add up all the votes. The sum $s$ is the number of people who voted 1. No multiplication is needed.

**Step 2.** Now we want "1 if $s$ is more than half, otherwise 0". We have no comparison, only plus and times. But we know that $s$ can only be $0,1,2,\dots,n$. So draw a curve that has exactly the right height at each of these points.

For $n=3$ the table is

| Number of 1s | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Result | 0 | 0 | 1 | 1 |

Through four points there is a curve of degree 3. In general there is one of degree $n$, by [[Q2.14]].

**Step 3.** Evaluate the curve. You need $s^2,s^3,\dots,s^n$, each one from the last by a single multiplication. That makes $n-1$. Multiplying by the fixed numbers in front is not counted, because those are public.

Why must $q$ be greater than $n$? So that the sum does not jump back to 0, and so that the points $0,\dots,n$ are all different.
== write
- **Step 1, the sum.** Compute $s=x_1+x_2+\dots+x_n$ with $n-1$ additions. Since $q>n$, there is no wrap-around, and $s\in\{0,1,\dots,n\}$ is the number of ones.
- **Step 2, the polynomial.** We want $P$ with $P(s)=0$ for $s\le\frac{n-1}2$ and $P(s)=1$ for $s\ge\frac{n+1}2$.
- The points $0,1,\dots,n$ are $n+1$ different elements of $\Z_q$, because $q>n$. So by Lagrange interpolation there is exactly one such $P(s)=a_0+a_1s+\dots+a_ns^n$ of degree at most $n$.
- The coefficients $a_j$ depend only on $n$ and $q$, so they are public constants that are computed once.
- **Step 3, evaluating it.** Compute $s^2=s\cdot s$, $s^3=s^2\cdot s$, up to $s^n$. This uses $n-1$ multiplication gates.
- Output $a_0+a_1s+\dots+a_ns^n$. This needs $n$ additions and multiplications by constants, which are not counted as multiplication gates.
- **Total.** $n-1$ multiplication gates and $(n-1)+n=2n-1=O(n)$ addition gates.
== note
Example with $n=3$. We need $P(0)=P(1)=0$ and $P(2)=P(3)=1$. Interpolation gives $P(s)=\frac{s(s-1)(7-2s)}6$. Check that $P(2)=\frac{2\cdot 1\cdot 3}6=1$ and $P(3)=\frac{3\cdot 2\cdot 1}6=1$. The division by 6 means multiplying by the inverse of 6 mod $q$.
:::

::: q PS4.6 | Table lookup as an arithmetic circuit | explain | medium
$f(x_1,\dots,x_n,x)=1$ if $x\in\{x_1,\dots,x_n\}$ and 0 otherwise, for inputs in $\Z_q$. Give an arithmetic circuit for $f$ that uses $O(n+\log q)$ multiplication gates and $O(n)$ addition or subtraction gates. (Hint: Fermat's little theorem.)
== ask
Is a number $x$ in the list $x_1,\dots,x_n$? Answer with 1 or 0, using only plus, minus and times.
== use
A product is zero exactly when some factor is zero. Then turn "zero or not" into 1 or 0 by raising to the power $q-1$.
== idea
**Step 1.** Subtract $x$ from each number in the list. If $x$ is in the list, one of the differences is 0.

**Step 2.** Multiply all the differences. If even one of them is 0, the whole product is 0. If none is 0, the product is not 0 (this is true because $q$ is a prime). So now we have "0 means yes, and anything else means no".

**Step 3.** "Anything else" must become exactly 1. Here Fermat's little theorem helps. Any nonzero number raised to the power $q-1$ gives 1, and 0 stays 0.

**Step 4.** Now 0 means yes and 1 means no. We want it the other way round, so compute 1 minus the result.

**How expensive?** The product needs $n-1$ multiplications. The power looks expensive, but by squaring again and again you need only about $2\log_2q$. For a 256-bit $q$ this is about 510 multiplications.
== write
- **Step 1.** Compute $d_i=x-x_i$ for all $i$, with $n$ subtractions. Then $d_i=0$ exactly when $x=x_i$.
- **Step 2.** Compute $d=d_1d_2\cdots d_n$ with $n-1$ multiplications. $q$ is prime, so $d=0$ exactly when some $d_i=0$.
? In a field, a product of nonzero elements is nonzero.
- **Step 3.** Compute $e=d^{\,q-1}$. By Fermat's little theorem $e=1$ if $d\ne 0$, and $e=0$ if $d=0$.
- **Step 4.** Output $1-e$, with one subtraction.
- **Correct.** If $x$ is in the list, then $d=0$, $e=0$ and the output is 1. If it is not, then $d\ne 0$, $e=1$ and the output is 0.
- **Cost of step 3.** Repeated squaring takes at most $2\lfloor\log_2(q-1)\rfloor$ multiplications.
? Square $\lfloor\log_2(q-1)\rfloor$ times to get $d,d^2,d^4,\dots$, then multiply together the powers that appear in the binary form of $q-1$.
- **Total.** At most $n-1+2\log_2q=O(n+\log q)$ multiplications, and $n+1=O(n)$ subtractions.
:::

::: q PS4.7 | Multiplying with OT | reduce | hard bank:medium
$P_1$ holds $a\in\Z_q$ and $P_2$ holds $b\in\Z_q$. They want $c_1+c_2=ab$ without revealing $a$ or $b$. Write $a=\sum_{i=0}^n\alpha_i2^i$ with bits $\alpha_i$. $P_2$ picks uniform $r_0,\dots,r_n\in\Z_q$. In OT number $i$, $P_2$ is the sender with $(r_i,\ r_i+b)$ and $P_1$ is the receiver with choice $\alpha_i$, getting $t_i$. $P_1$ sets $c_1=\sum_i2^it_i$ and $P_2$ sets $c_2=-\sum_i2^ir_i$. (a) Show $c_1+c_2=ab$. (b) Design a simulator to show that if the OT is secure, $P_1$ learns nothing about $b$ and $P_2$ learns nothing about $a$.
== ask
Person 1 has a number $a$ and person 2 has a number $b$. They want two random-looking pieces whose sum is $a\times b$, without showing each other their numbers. Use 1-out-of-2 OT.
== use
Write $t_i$ as one formula, $t_i=r_i+\alpha_ib$. For (b), what does each side see, and could it have made this up by itself?
== idea
Do it the way you learnt long multiplication, but in binary. Take $a=5$, which is 101 in binary. Then $5b=1\cdot b+0\cdot2b+1\cdot4b$. So for each bit of $a$, person 1 needs either $b$ or 0.

She cannot simply be given $b$, so person 2 hides it. For each bit he picks a random number $r$ and offers two things through OT.

- If your bit is 0, take $r$.
- If your bit is 1, take $r+b$.

She gets one of them, and to her it looks like a random number in both cases. He does not know which one she took.

In the end she adds everything up, each with its weight 1, 2, 4 and so on. Her sum is $ab$ plus all the random numbers. He knows the random numbers, so he puts minus their sum into his piece. The two pieces together make $ab$.

**Privacy.** She has seen only random numbers. She could have invented them at home. He has seen nothing at all. The two simulators in (b) are the formal version of this.
== write
**(a)**

- If $\alpha_i=0$, $P_1$ gets $t_i=r_i$. If $\alpha_i=1$, it gets $t_i=r_i+b$. In both cases $t_i=r_i+\alpha_ib$.
- $c_1+c_2=\sum_i2^it_i-\sum_i2^ir_i=\sum_i2^i(t_i-r_i)$.
- $=\sum_i2^i\alpha_ib=b\sum_i2^i\alpha_i=ab$.

**(b) $P_1$ is corrupted**

- $P_1$ sees its input $a$ and, from the secure OTs, only the values $t_0,\dots,t_n$. Its output is $c_1$.
- Each $t_i=r_i+\alpha_ib$ with $r_i$ uniform and unknown to $P_1$. So the $t_i$ are uniform and independent, whatever $b$ is.
- **Simulator for $P_1$.** The input is $(a,c_1)$. Pick $t_1,\dots,t_n$ uniformly in $\Z_q$ and set $t_0=c_1-\sum_{i\ge 1}2^it_i$. Then use the OT receiver simulator for each instance, with choice $\alpha_i$ and result $t_i$.
- **It is correct.** In the real protocol the $t_i$ are uniform subject to $\sum_i2^it_i=c_1$. The simulator produces exactly this distribution. It never used $b$, so $P_1$ learns nothing about $b$.

**(b) $P_2$ is corrupted**

- $P_2$ sees its input $b$, its own $r_i$, and its side of the OTs. As an OT sender it receives no output.
- **Simulator for $P_2$.** The input is $(b,c_2)$. Pick $r_1,\dots,r_n$ uniformly and set $r_0=-c_2-\sum_{i\ge 1}2^ir_i$. Then use the OT sender simulator for each instance with the pair $(r_i,r_i+b)$.
- **It is correct.** The $r_i$ have the real distribution given $c_2$. By the security of OT against the sender, the simulated OT messages cannot be told from real ones, even though the simulator does not know $\alpha_i$.
- The simulator never used $a$, so $P_2$ learns nothing about $a$.
== note
To multiply two *shared* values $x=x_1+x_2$ and $y=y_1+y_2$, expand the product into $x_1y_1+x_1y_2+x_2y_1+x_2y_2$. The first and last terms are local. Run this protocol once for each of the two mixed terms.
:::

## 4.3 Byzantine agreement {#byzantine 65}

### In simple words

Several generals surround a city. They can win only if all of them attack together, or all of them retreat together. They can only send messengers to each other, and some of the generals are traitors. A traitor may tell one general "attack" and another one "retreat". Can the loyal generals still come to the same decision?

This is **Byzantine agreement**. In computing, the generals are servers. A faulty or hacked server can send different things to different people. A bank that has copies of its data on several servers has exactly this problem.

There are two important rules. All the honest ones must decide the same (**agreement**). And if all the honest ones wanted the same thing from the beginning, that must be the result (**validity**). Without the second rule they could always say "retreat", and the problem would be silly.

$n$ is the number of all parties and $f$ is the number of traitors among them.

Several parties are connected by private channels. Some of them are **Byzantine**, meaning that they may lie or tell different stories to different people. The honest ones must still agree.

::: def Byzantine agreement and broadcast
In **Byzantine agreement** (BA), every party $P_i$ starts with a value $v_i$ and must output a value, such that

1. **Agreement.** All honest parties output the same value.
2. **Validity.** If all honest parties start with the same $v$, they output $v$.
3. **Termination.** Every honest party outputs something.

In **broadcast**, one party, the sender, has a value $v$. All honest parties must output the same value, and if the sender is honest that value is $v$.
:::

With $n$ parties and $f$ Byzantine ones, agreement without signatures is possible only when $n>3f$. With signatures, broadcast is possible for any $f<n$, and agreement for $n>2f$.

::: q PS4.29 | Three parties, one traitor | count | hard bank:easy
Prove that no Byzantine agreement protocol exists for 3 parties with 1 of them being Byzantine.
== ask
Three parties, and one of them is a traitor. There are no signatures. Show that **no** protocol can work, however clever it may be.
== use
Connect **six** honest copies of the parties in a ring. Each pair of neighbours cannot tell the ring from a real run with a liar. Three of these pairs lead to a contradiction. Here there are no signatures.
== idea
First feel the problem. Asha hears "attack" from Bharat. Charu tells her, "Bharat told me to retreat." Somebody is lying, but is it Bharat or Charu? Asha has no way to find out. Both cases look exactly the same to her.

To prove it for every possible protocol, we use a trick. Suppose there is a protocol with three programs $A$, $B$ and $C$. Install each program on two computers, so that we have six, and connect them in a **ring**. Three of them start with 0 and three start with 1.

From the inside, no program can detect this. $A$ is still connected to one $B$ and one $C$, as usual.

Now look at two neighbours in the ring. For them, everything that the other four do could also be the work of one traitor. So for these two it is the same as a normal run with a traitor. The protocol has to work.

- Neighbours $B_0,C_0$ both started with 0. So they must say 0.
- Neighbours $A_1,B_1$ both started with 1. So they must say 1.
- $C_0$ and $A_1$ are also neighbours, and both are honest. So they must say **the same**.

But $C_0$ says 0 and $A_1$ says 1. That is a contradiction, so there is no such protocol.
== write
- Suppose a protocol exists, with programs $A,B,C$ for the three parties, which works with any one Byzantine party.
- **The ring.** Take two copies of each program and connect them in a circle in the order $A_0,B_0,C_0,A_1,B_1,C_1$ and back to $A_0$. Copies with index 0 start with input 0, and copies with index 1 start with input 1.
- Every copy has one neighbour of each of the other two kinds, so it runs its program normally. For example, $A_0$ is connected to $B_0$ and $C_1$.
- **Key point.** Take any two neighbours in the ring. A single Byzantine party of the third kind could simulate the other four copies in its head. So the two neighbours behave exactly as in a real run with three parties, where they are both honest.
- **Pair $B_0,C_0$.** Both are honest with input 0, and the Byzantine $A$ simulates the rest. By validity both output 0. So $C_0$ outputs 0.
- **Pair $A_1,B_1$.** Both are honest with input 1, and the Byzantine $C$ simulates the rest. By validity both output 1. So $A_1$ outputs 1.
- **Pair $C_0,A_1$.** Both are honest, with inputs 0 and 1, and the Byzantine $B$ simulates the rest. By **agreement** they must output the same value.
- But $C_0$ outputs 0 and $A_1$ outputs 1 in the same run of the ring. This is a contradiction, so no such protocol exists.
== note
The same idea gives $n>3f$ in general. Split the $n\le 3f$ parties into three groups of at most $f$ and treat each group as one party. With signatures the proof fails, because the Byzantine party cannot simulate the honest copies' signatures.
:::

::: q PS4.30 | Authenticated agreement, and broadcast | explain | hard bank:easy
State the authenticated Byzantine agreement protocol and show how the Byzantine agreement problem can be reduced to the broadcast problem.
== ask
Now everyone can **sign** messages, and signatures cannot be forged. Describe the protocol by Dolev and Strong, in which one sender tells everyone a value. Then show how to get agreement out of such a broadcast.
== use
In the protocol, a message is believed in round $r$ only if it carries $r$ different signatures. For the reduction, let everybody broadcast their input and take the majority.
== idea
With signatures, a liar can no longer say "Bharat told me to retreat" unless Bharat has really signed that.

**The protocol.** The sender signs his value and sends it to all. Whoever receives a value for the first time adds his own signature and passes it on. There is one strict rule. **In round $r$, a value counts only if it carries at least $r$ different signatures.** There are $f+1$ rounds.

**Why this rule?** The danger is that a traitor shows a second value to only one person in the last minute, when there is no time to tell the others. But in the last round, $f+1$ signatures are needed. There are only $f$ traitors, so at least one honest person has signed. That person has already sent the value to everybody. So nobody can be surprised at the end.

At the end everybody has seen the same set of values. If there is exactly one value, take it. If there are two or none, the sender is a traitor, and everybody takes the agreed default value.

**Agreement from broadcast.** Everybody broadcasts his own wish, so there are $n$ broadcasts. Everybody now has the same list of $n$ wishes. Take the one that appears most often. The same list gives the same result. And if all the honest ones wished the same, and they are more than half, then they win the vote.
== write
**The Dolev–Strong protocol (authenticated broadcast)**

- **Setting.** There are $n$ parties, at most $f$ of them Byzantine. Everyone knows everyone's public key, and signatures cannot be forged. Time runs in $f+1$ rounds.
- **Round 1.** The sender signs its value $v$ and sends $(v,\sigma_S)$ to everyone.
- **Rounds $r=1,\dots,f+1$.** Suppose $P_i$ receives, by the end of round $r$, a value $v$ with valid signatures of at least $r$ **different** parties, including the sender. If $v$ is new to $P_i$, it adds $v$ to its set $V_i$.
- If $r\le f$, it adds its own signature and sends the result to everyone in round $r+1$.
- **End.** If $V_i$ contains exactly one value, output it. Otherwise output a default value, such as 0.

**Why it works**

- **Honest sender.** Everyone adds $v$ in round 1. Nobody can forge the sender's signature on another value, so $V_i=\{v\}$ for every honest $P_i$.
- **Agreement.** Suppose an honest $P_i$ adds $v$ in round $r\le f$. It sends $v$ with at least $r+1$ signatures to everyone, so all honest parties add $v$ by round $r+1$.
- If $P_i$ adds $v$ in round $f+1$, then $v$ carries $f+1$ signatures. At least one signer is honest. That signer had added $v$ in an earlier round and sent it to everyone.
- So all honest parties end with the same set $V_i$, and give the same output.

**Agreement from broadcast**

- Assume a broadcast protocol and an honest majority, $n>2f$.
- Every party $P_i$ broadcasts its input $v_i$, using $n$ separate runs. Every party then holds a list $(w_1,\dots,w_n)$ and outputs the value that appears most often, with a fixed rule for ties.
- **Agreement.** Broadcast guarantees that all honest parties hold the same list, even for Byzantine senders. The same list gives the same output.
- **Validity.** If all honest parties start with $v$, then $v$ appears at least $n-f>\frac n2$ times. So the output is $v$.
== note
The reduction also works in the other direction. To broadcast with a BA protocol, the sender sends its value to everyone, and then all run BA on what they received. If the sender is honest, validity gives its value. If not, agreement still holds. So for $n>2f$ the two problems are equivalent.
:::

## 4.4 Proof of work {#pow 80}

### In simple words

When you have a bank account, it is the bank that makes the entries in your passbook. In Bitcoin there is no bank, and everybody has a copy of one huge common passbook, the **blockchain**. Its pages are called blocks, and on each page is written the hash of the page before it. If somebody changes an old page, the hash of that page changes too. It no longer matches what is written on the next one.

Who gets to write the next page is decided by a kind of lottery. You put some number $x$ (a **nonce**) on your page and compute the hash of the page. If the hash is small enough you have won and can add your page. Otherwise you try another number. Since there is no shortcut, winning proves that you have done a great deal of calculation. This is why it is called **proof of work**. The people who do it are called **miners**, and the winner gets a reward.

Now and then two people win at nearly the same time, and then there are two versions of the passbook. The rule is that the **longer** one counts. The pages that are only in the other one become worthless, along with their rewards.

**Hash power** is your share of all the calculations that are going on in the network. Somebody with 10% of the hash power wins about 10% of the pages.

A **blockchain** is a list of blocks, in which each block contains the hash of the one before. In Bitcoin anyone may add a block, but only after solving a puzzle called **proof of work**. They must find a nonce $x$ such that the hash of the block header is below a target $T$. This makes adding blocks expensive, and it makes rewriting history as expensive as redoing all the work.

**The longest chain rule.** If two blocks appear at the same time, the chain splits into a **fork**. Miners extend the longest chain, and the shorter branch is dropped. Blocks in a dropped branch earn nothing.

::: q PS4.31 | Proof of work and hash properties | compute | medium
Miners look for a nonce such that the block header hashes to a value below $T$. $H$ is a random oracle with 256-bit outputs. (a) For $T=2^{200}$, what is the probability that a single hash evaluation gives a valid block? What is the expected number of evaluations? (b) Explain why the puzzle strictly requires preimage resistance. (c) Does it strictly require collision resistance? Say whether an attacker who can find arbitrary collisions gains a meaningful advantage in mining.
== ask
A block is valid if its 256-bit hash is below a limit $T=2^{200}$. (a) How likely is a single try to succeed, and how many tries do you need on average? (b) and (c) ask which safety level of the hash function from [[2.2]] is needed for this.
== use
Below $T$ there are exactly $T$ values. Each try is an independent coin flip with a small chance of success.
== idea
**(a)** The hash is a random number from 0 to $2^{256}-1$. Below $T$ there are $2^{200}$ numbers. So the chance is $\frac{2^{200}}{2^{256}}=2^{-56}$.

If something has a chance of $\frac16$, like a six on a die, you need 6 throws on average. In the same way you need $2^{56}$ tries here, about 720 crore crore.

**(b) Preimage resistance means** that you cannot go from a hash back to an input. If you could, you would choose a small hash, say 5, and compute an input for it. You would have a valid block at once without any work. Then the lottery would be pointless. So it is needed.

**(c) Collision resistance means** that nobody can find two inputs with the same hash. Suppose someone could. He would have two inputs with the same hash. But that hash is some arbitrary number and almost never below $T$. So he does not win the lottery any faster. It is not needed for *mining*.

It is needed in other places. With two versions of a page that have the same hash, one could secretly swap the pages.
== write
**(a)**

- The output is uniform on $\{0,\dots,2^{256}-1\}$. Exactly $T=2^{200}$ of these values are below $T$.
- So $\Pr[\text{valid}]=\dfrac{2^{200}}{2^{256}}=\mathbf{2^{-56}}\approx 1.4\times10^{-17}$.
- The tries are independent, each with success probability $p=2^{-56}$. The expected number until the first success is $\frac1p=\mathbf{2^{56}}\approx 7.2\times 10^{16}$.
? Let $E$ be the expected number of tries. One try is always used, and with probability $1-p$ we start again. So $E=1+(1-p)E$, which gives $E=1/p$.

**(b)**

- A solution is an input whose hash lies in the target set $\{0,\dots,T-1\}$. The puzzle is only a proof of *work* if trying inputs one after another is the best method.
- If preimages could be computed, a miner would pick any $y<T$ and compute an input with the right header fields and $H(\text{input})=y$ directly. It would need no work.
- Then blocks would cost nothing. Anyone could rebuild the chain from any point. The longest chain would no longer show who spent the most work.
? Strictly, the property needed is that it is hard to find an input that hashes into a *range* and contains the given header fields. Inverting $H$ is the most direct way to break this.

**(c)**

- **No.** A collision is a pair $x\ne y$ with $H(x)=H(y)$. The attacker does not control what the common value is.
- To help in mining, the common value would have to be below $T$. For an arbitrary collision this happens with probability $2^{-56}$, the same as for a random guess.
- Two nonces with the same hash also do not give two rewards, because only one block is needed at each height.
- So an attacker who finds arbitrary collisions gains no meaningful advantage in **mining**.
- Collision resistance is still needed **elsewhere** in the blockchain. With a collision in the Merkle tree of transactions, or in the hash that links blocks, an attacker could swap the contents of a block without changing its hash.
:::

**Selfish mining** breaks the rule that a block is announced immediately. The pool keeps its new blocks secret and works on a private chain. When the honest miners catch up, the pool publishes just enough to make the honest blocks worthless. The pool also loses some blocks this way, but the honest miners may lose more.

The question is how large a pool must be before this pays. Follow the pool's **lead**, which is the number of blocks by which its private chain is ahead.

::: q PS4.32 | The selfish mining threshold | compute | hard bank:medium
A pool with a fraction $\alpha$ of the hash power mines selfishly, and the honest miners have $1-\alpha$. The connectivity advantage is $\gamma=0$. This means that when the pool and the honest network have competing blocks of the same height, honest miners build on the honest block. Derive the threshold fraction $\alpha$ above which selfish mining gives a higher relative revenue than honest mining.
== ask
A group of miners (a "pool") with a share $\alpha$ of the hash power plays a trick. The miners keep every block they find a secret and go on working on the next one. From which $\alpha$ onwards does this earn more than playing fair? $\gamma=0$ means that in a tie, all the others side with the honest block.
== use
Make a Markov chain (a system that jumps between states with fixed probabilities) on the pool's lead. Find how often it is in each state, then count the blocks that each side earns.
== idea
Why should hiding a block help at all? As long as the pool keeps its block secret, everybody else goes on working on an old page. When the pool then publishes a longer chain, all that work is thrown away. The pool also loses a block now and then. But if the others lose more, the pool's **share** of the surviving blocks goes up. The rewards depend on this share.

To calculate it, keep track of the "lead". This is the number of secret blocks by which the pool is ahead.

- When the pool finds a block (chance $\alpha$), the lead goes up by 1.
- When the others find one (chance $1-\alpha$), the pool has to react. With a lead of 1 it publishes its block and there is a tie. With a lead of 2 it publishes both and wins both. If the lead is larger, it publishes only one block and stays ahead.

A system like this, which jumps between states with fixed chances, is called a **Markov chain**. The calculation then has four steps.

1. Find how often each lead occurs. In the long run the jumps up from a state must balance the jumps back down to it. This gives you one equation for each state.
2. For every state, note who earns how many blocks there.
3. Add up the pool's blocks to get $R_p$, and the blocks of the others to get $R_h$.
4. An honest pool would earn the share $\alpha$, so solve $\frac{R_p}{R_p+R_h}>\alpha$.

Nearly everything cancels in the last step and you are left with $\alpha>1-2\alpha$, which means $\alpha>\frac13$.

In the exam, draw the states first and write the chances on the arrows. The equations can be read off from the picture.
== write
**The strategy**

- At each step, the next block is found by the pool with probability $\alpha$ and by the honest miners with probability $\beta=1-\alpha$. Assume $\alpha<\frac12$.
- **State 0** (no lead). Pool finds a block: keep it secret and go to state 1. Honest block: the pool accepts it and stays in 0.
- **State 1**. Pool finds: go to 2. Honest block: the pool publishes its block at once. Now two branches of equal length compete. Call this state $0'$.
- **State $0'$.** The next block decides. With $\gamma=0$, all honest miners work on the honest branch. Either way go to 0.
- **State 2**. Honest block: the pool publishes both of its blocks and overrides the honest one. Go to 0.
- **State $k\ge 3$**. Honest block: the pool publishes one block and goes to $k-1$.

**How often each state occurs**

- Let $p_k$ be the long-run fraction of time in state $k$. In the long run, flow into a state equals flow out of it. Scale so that $p_0=1$, since only ratios matter.
- $p_1=\alpha p_0=\alpha$.
? State 1 is entered only from 0, and is left at every step.
- $p_{0'}=\beta p_1=\alpha\beta$.
- $\beta p_2=\alpha p_1$, and $\beta p_k=\alpha p_{k-1}$ for $k\ge 3$.
? Consider the line between states $\le k-1$ and states $\ge k$. It is crossed upwards at rate $\alpha p_{k-1}$ and downwards at rate $\beta p_k$. These must be equal.
- So $p_k=\alpha\rho^{k-1}$ for $k\ge 1$, where $\rho=\alpha/\beta<1$.

**Blocks earned**

- **Pool.** In $0'$ the pool finds the next block (probability $\alpha$), its branch wins and it earns 2. In state 2 an honest block makes it publish, and it earns 2. In state $k\ge 3$ an honest block makes it publish one, and it earns 1.
- $$R_p=2\alpha\,p_{0'}+2\beta\,p_2+\beta\sum_{k\ge 3}p_k$$
- The terms are $2\alpha\cdot\alpha\beta=2\alpha^2(1-\alpha)$, then $2\beta p_2=2\alpha p_1=2\alpha^2$, and then $\beta\sum_{k\ge3}p_k=\alpha\sum_{k\ge 2}p_k=\dfrac{\alpha^3}{1-2\alpha}$.
? $\sum_{k\ge 2}p_k=\alpha(\rho+\rho^2+\dots)=\alpha\frac{\rho}{1-\rho}$.
? $\frac\rho{1-\rho}=\frac{\alpha/\beta}{(\beta-\alpha)/\beta}=\frac\alpha{\beta-\alpha}=\frac\alpha{1-2\alpha}$.
- $$R_p=\alpha^2\left(4-2\alpha+\frac{\alpha}{1-2\alpha}\right)$$
- **Honest miners.** In state 0 an honest block earns 1. In $0'$ an honest block (probability $\beta$) makes the honest branch win, and they earn 2.
- $$R_h=\beta p_0+2\beta p_{0'}=(1-\alpha)+2\alpha(1-\alpha)^2=(1-\alpha)(1+2\alpha-2\alpha^2)$$

**The threshold**

- Selfish mining pays if $\dfrac{R_p}{R_p+R_h}>\alpha$, which is the same as $(1-\alpha)R_p>\alpha R_h$.
- Put in both formulas and divide both sides by $\alpha(1-\alpha)$. This gives
- $$4\alpha-2\alpha^2+\frac{\alpha^2}{1-2\alpha}>1+2\alpha-2\alpha^2$$
- Cancel $-2\alpha^2$ and subtract $2\alpha$. This leaves $\dfrac{\alpha^2}{1-2\alpha}>1-2\alpha$.
- Multiply by $1-2\alpha>0$. This gives $\alpha^2>(1-2\alpha)^2$. Both bases are positive, so $\alpha>1-2\alpha$.
- So selfish mining is strictly more profitable exactly when
- $$\alpha>\frac13$$
== note
Check at $\alpha=0.4$. $R_p=0.16(3.2+2)=0.832$ and $R_h=0.6\cdot 1.48=0.888$. The pool's share is $0.832/1.72=0.484$, more than 0.4. At $\alpha=0.25$ the share is 0.195, less than 0.25.

With a general $\gamma$ the threshold is $\frac{1-\gamma}{3-2\gamma}$. It equals $\frac13$ at $\gamma=0$, and drops to 0 at $\gamma=1$. (Eyal and Sirer, 2014.)
:::

::: remember For this page
- In OT proofs the main line is "this value is masked by a pad the other side does not know".
- Count multiplications of secrets. Additions and constants are free.
- Three parties cannot survive one traitor without signatures. The proof is a ring of six.
- Proof of work needs hard preimages. Collisions do not help a miner.
:::
