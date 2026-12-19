desc: Problem Set 1 of POIS 2026, taught and solved. Classical ciphers, perfect secrecy, negligible functions, one-way functions, hard-core bits, PRGs, PRFs, CPA security and modes of operation.
lead: How can you send a message that only your friend can read? This page builds the answer from the beginning and solves all 28 questions of Problem Set 1.

Suppose you want to tell a friend something, and a stranger can read everything you send. The two of you share a short secret, like a password. You scramble the message with it, and your friend uses the same secret to unscramble it. The stranger sees only the scrambled text.

How should you scramble it? That is the question on this whole page.

1. You first break some old ciphers by hand, to see what goes wrong ([[1.1]]).
2. Then you meet a method that nobody can ever break. Its problem is that the secret must be as long as the message ([[1.2]]).
3. In the rest of the page you learn how to manage with a short secret. The trick is to stretch it into a long string that looks random.

Some section names below will look strange now. Each new word is explained where it first comes up, so you need not know any of them yet.

If you have not read [[basics]], do that first. The symbols and the way of writing proofs are explained there.

{{times}}

## 1.1 Ciphers you can break by hand {#classical 75}

### In simple words

As children many of us wrote secret notes by moving every letter a few places ahead. "cab" became "fde". That is the **shift cipher**. The number of places, here 3, is the key. A friend who knows the key moves each letter back.

It is easy to break. There are only 26 possible keys, so an attacker tries all of them and sees which one gives proper English.

The **substitution cipher** uses a whole table instead, for example a→q, b→m, c→x. The number of tables is $26!=26\cdot25\cdots1$, which is far too many to try one by one. It still breaks. The letter e is the most common in English, so the most common letter in the ciphertext probably stands for e.

The **Vigenère cipher** uses a word as the key. With the key "dog" (3, 14, 6), the first letter is shifted by 3, the second by 14, the third by 6, the fourth by 3 again, and so on. The length of the key word is called the **period**.

The sections below write the same three ciphers with symbols.

An **encryption scheme** is three algorithms.

- $\Gen$ makes a key $k$.
- $\Enc_k(m)$ turns the message $m$ (the **plaintext**) into a **ciphertext** $c$.
- $\Dec_k(c)$ turns $c$ back into $m$.

Number the letters a = 0, b = 1, up to z = 25. All arithmetic in this section is mod 26.

| Cipher | Key | Encryption of the $i$-th letter | Number of keys |
|---|---|---|---|
| Shift | one number $k$ | $m_i+k$ | 26 |
| Substitution | a rearrangement $\pi$ of the alphabet | $\pi(m_i)$ | $26!$ |
| Vigenère | a word $k_1\dots k_t$ of period $t$ | $m_i+k_{i\bmod t}$ | $26^t$ |

With Vigenère, the key word is repeated until it is as long as the message. Letters 1, $t+1$, $2t+1$ and so on are all shifted by the same amount.

**Kerckhoffs' principle** says a cipher must stay secure when everything except the key is public. Algorithms get leaked sooner or later. A key can be replaced in a second.

::: q PS1.1 | The leaked algorithm | explain | easy
A company's secret encryption algorithm leaks, but its keys stay secret. Soon after, the system is successfully attacked.

(a) What does this say about the original design assumptions? (b) State a design guideline on what may be public and what must stay secret. (c) Explain and differentiate forward and backward secrecy.
== ask
A company kept its locking method secret, and the method got leaked. Although nobody stole the keys, the system was broken soon after. Say what was wrong with the design and which rule the company had ignored. You also have to explain two terms about what happens after a key is stolen.
== use
Kerckhoffs' principle. For (c), ask which messages are still safe after today's key leaks. Is it the older ones or the newer ones?
== idea
Take the lock on your hostel door. Every thief in the city knows how such locks work. Your room is still safe as long as only you have your key. A good lock does not depend on the thief being ignorant about locks.

The company's system depended on exactly that. Once the method leaked, the attackers could break it without having any key. The keys had never been of any use. The weakness was there from the first day, and this is what you write for (a).

The rule asked for in (b) is **Kerckhoffs' principle**. You should assume that the attacker knows everything except the key. This is sensible because a leaked key can be changed in a minute. A leaked method means redesigning the whole system.

For (c), suppose that a thief steals today's key from your phone.

- If he still cannot read the chats that he recorded last month, then you have **forward secrecy**. The old chats are safe because each day had its own key, which was deleted afterwards.
- If he cannot read next month's chats either, then you have **backward secrecy**. Fresh randomness goes into the key and the stolen one stops being of use.

So with forward secrecy the past is safe, whereas with backward secrecy the future is safe. The names sound the wrong way round, so learn them along with this example.
== write
**(a)**

- The designers relied on the algorithm being secret. This is called security through obscurity.
- The keys were still secret when the attack worked, so the key was not what protected the messages.
- The algorithm was weak from the start. The leak only exposed the weakness.

**(b)**

- Kerckhoffs' principle says that the scheme must be secure even if everything about it except the key is public.
- May be public: the algorithms $\Gen,\Enc,\Dec$, the parameters, the code and all ciphertexts.
- Must be secret: the key, and the random bits used to make it.
- This is sensible because a key is short and easy to replace, whereas an algorithm is neither. Public algorithms also get tested by many experts.

**(c)**

- **Forward secrecy.** If a key is exposed today, messages from *earlier* sessions stay secret.
? It is achieved by using a fresh key for each session and deleting it afterwards. An example is a new Diffie–Hellman exchange per session, with the long-term key used only to sign.
- **Backward secrecy.** If a key is exposed today, messages from *later* sessions are secret again.
? It is achieved by mixing new randomness into the key, so that the old key is not enough to compute the next one. It is also called post-compromise security or future secrecy.
- The difference is the direction in time. Forward secrecy is about the past, and for it old keys must be impossible to recompute. Backward secrecy is about the future, and for it you need fresh randomness.
== note
In papers on group messaging the two names are often used for a different idea. There, forward secrecy means a member who *leaves* cannot read later messages. Backward secrecy means a member who *joins* cannot read earlier ones. Write your definition before you compare them, so the marker knows which one you mean.
:::

::: q PS1.4 | Substitution followed by a shift | attack | easy
Modify the substitution cipher. First apply a substitution, then a shift cipher to the result. Describe this scheme formally and show how to break it.
== ask
Somebody locks a message twice. First each letter is replaced using a table, and then the result is shifted. Write this as a proper scheme with symbols, and show that it is no harder to break than one lock.
== use
What is a rearrangement of the alphabet followed by a shift? It is another rearrangement of the alphabet.
== idea
Follow one letter through both steps. Say the table sends a to q. If the shift is 3, then q becomes t. In the end every a in the message has turned into a t. The same thing happens to each of the other letters. The two steps together are just another table.

Once you see this, there is nothing new to attack. The attacker does not care how the table was prepared, so he breaks it like any substitution cipher. He counts the letters in the ciphertext and guesses that the most common one is e. Then he corrects his guesses as half-decoded words begin to appear.

In the exam answer, $\pi$ is the first table and $k$ is the shift. The combined table is $\sigma(x)=\pi(x)+k$, where $\sigma$ is read "sigma". The only thing you have to prove is that $\sigma$ never sends two letters to the same place. Otherwise it would not be a proper table. This is true because neither of the two steps ever does so.
== write
- $\Gen$ picks a uniform rearrangement $\pi$ of $\Z_{26}$ and a uniform shift $k\in\Z_{26}$. The key is $(\pi,k)$.
- $\Enc_{\pi,k}(m_1\dots m_\ell)=c_1\dots c_\ell$ where $c_i=\pi(m_i)+k \bmod 26$.
- $\Dec_{\pi,k}(c_1\dots c_\ell)=m_1\dots m_\ell$ where $m_i=\pi^{-1}(c_i-k \bmod 26)$.
- Define $\sigma(x)=\pi(x)+k\bmod 26$. Then $\sigma$ is also a rearrangement of the alphabet.
? $\pi$ is one-to-one, and adding $k$ mod 26 is one-to-one. Doing one after the other is still one-to-one.
- So $c_i=\sigma(m_i)$. The scheme **is** a plain substitution cipher with key $\sigma$. The shift adds nothing.
- For a uniform $\pi$, $\sigma$ is uniform too. There are still only $26!$ different encryption functions, with 26 keys $(\pi,k)$ for each one.
- **Attack with ciphertext only.** Count the letters in $c$. Match the most common ones to e, t, a, o. Use common pairs such as th and he, and double letters, to correct the guesses until the text makes sense.
? $\sigma$ sends each plaintext letter to one fixed ciphertext letter. So the frequency pattern of English is still there, only relabelled.
- **Attack with a chosen plaintext.** Ask for the encryption of abc...z. The answer lists $\sigma(0),\dots,\sigma(25)$, which is everything needed to decrypt.
- The pair $(\pi,k)$ itself cannot be found, since 26 pairs give the same $\sigma$. It is not needed, because $\sigma^{-1}$ decrypts everything.
:::

::: q PS1.5 | Chosen-plaintext attacks on old ciphers | attack | easy
The adversary can get the encryption of any message it chooses. (a) Show how to learn the key of the shift, substitution and Vigenère ciphers using a single plaintext each. What is the shortest plaintext that works? (b) For Vigenère, treat the case where the period $t$ is known, and the case where only a bound $t_{\max}$ on it is known. In the second case an asymptotic bound on the length is enough.
== ask
You are allowed to give the machine any message and see its ciphertext, once. Choose the message so that the ciphertext tells you the whole key. Do it for each of the three old ciphers, and make the message as short as possible.
== use
The letter a is the number 0, and adding 0 changes nothing. So encrypting a's prints the key.
== idea
The letter a is number 0. When you add the key to 0, you get the key itself. So **encrypt a's, and the machine prints the key**.

- **Shift.** Send "a". If the answer is "d", the key is 3. One letter is enough.
- **Substitution.** You need the whole table. Send abc...y, which is 25 letters, and read off 25 entries. The last entry must be the letter that is left over, so z need not be sent.
- **Vigenère, key length $t$ known.** Send $t$ times the letter a. With the key "dog", "aaa" becomes "dog".

Now suppose you only know that the key has at most $t_{\max}$ letters. Send $2t_{\max}$ a's and you may see "dogdogdogd...". Find the shortest block that keeps repeating, which is "dog".

Why twice the maximum? To be sure that a block really repeats, you must see it at least two times. Even for the longest key, $2t_{\max}$ letters show the key twice.

$O(t_{\max})$ in the answer means "at most a fixed number times $t_{\max}$", and here that number is 2.
== write
**Shift**

- Ask for the encryption of the single letter a. The answer is $0+k=k$. Length 1 is enough, and 0 letters give nothing.

**Substitution**

- Ask for the encryption of 25 different letters, such as abc...y. This gives $\pi$ on those 25 letters. The one unused output letter must be $\pi(\text{z})$.
- Length 25 is the minimum.
? With only 24 known letters, two letters and two outputs are left over. They can be matched in two ways, and both fit what was seen.

**Vigenère with known period $t$**

- Ask for the encryption of $t$ letters a. The answer is $k_1k_2\dots k_t$.
- Length $t$ is the minimum.
? Ciphertext letter $i$ depends only on $k_i$. With fewer than $t$ letters, some $k_i$ has not been used at all and could be anything.

**Vigenère with $t\le t_{\max}$ unknown**

- Ask for the encryption of $2t_{\max}$ letters a. The answer is the key stream $s_1s_2\dots$, which is the key repeated.
- Find the smallest $p\le t_{\max}$ such that $s_i=s_{i+p}$ for every $i\le 2t_{\max}-p$. Output $s_1\dots s_p$ as the key.
- This $p$ is correct for the whole infinite key stream, so it decrypts every message.
? The true stream repeats every $t$ letters, so every position behaves like one of the positions $1,\dots,t$.
? For $i\le t$ we have $i+p\le t+p\le 2t_{\max}$. So the test covered position $i$, and $s_i=s_{i+p}$.
? Therefore $s_i=s_{i+p}$ holds at every position, and $p$ is a period of the whole stream.
- The length used is $2t_{\max}=O(t_{\max})$. At least $t_{\max}$ letters are needed in the worst case, since the period could be $t_{\max}$. So this is the best possible up to a constant.
:::

## 1.2 Perfect secrecy {#perfect 95}

### In simple words

The old ciphers leak something, such as which letter is the most common. Can a cipher leak **nothing at all**? Yes, and this section is about such ciphers.

Suppose that Eve believes there is a 70% chance that your message is "yes" and a 30% chance that it is "no". She then sees the ciphertext. If she still believes 70% and 30%, the ciphertext was of no use to her. That is **perfect secrecy**.

**The one-time pad** achieves it. Say the message is one bit and the key is a fair coin toss. If the coin is 0, send the message as it is. If the coin is 1, send the flipped message. Eve sees a 1. It could be the message 1 with coin 0, or the message 0 with coin 1. Both are equally likely. So the 1 tells her nothing.

For longer messages, toss one coin for every bit. This is exactly $c=m\oplus k$.

**How all proofs in this section go.** Fix a ciphertext. For each possible message, count how many keys turn that message into this ciphertext. If the count is the same for all messages, the ciphertext favours no message and the scheme is perfect. If some message has a count of 0, then Eve can cross it off her list. That is a leak.

Capital letters such as $M$, $K$ and $C$ stand for the message, key and ciphertext before we know their values, the way "the number on the die" makes sense even before you roll it. Small letters are actual values. The bar in $\Pr[M=m\mid C=c]$ is read "given that".

Think of the message as a random variable $M$. It can have any distribution, since the attacker may already know that "attack at dawn" is more likely than "xqzt". The ciphertext is a random variable $C$.

::: def Perfect secrecy
A scheme is **perfectly secret** if for every distribution of $M$, every message $m$ and every ciphertext $c$ with $\Pr[C=c]>0$,

$$\Pr[M=m\mid C=c]=\Pr[M=m].$$
:::

::: reading
The right side is what the attacker believed before seeing the ciphertext. The left side is what it believes afterwards. Perfect secrecy says the two are equal, so the attacker has learnt nothing from the ciphertext. There is no mention of computing power. Even an attacker with unlimited time learns nothing.
:::

The same thing can be said without any distribution on messages, and this form is easier to use. A scheme is perfectly secret if and only if for all messages $m_0,m_1$ and all $c$,

$$\Pr[\Enc_K(m_0)=c]=\Pr[\Enc_K(m_1)=c].$$

**The one-time pad.** The key $k$ is uniform in $\bits^\ell$, and $\Enc_k(m)=m\oplus k$. By the masking fact in [[B.2]], every ciphertext has probability $2^{-\ell}$ for every message. So it is perfectly secret.

::: html
<div id="pad"><div class="ctl"><label for="padin">Message</label><input id="padin" maxlength="4" value="meet" autocomplete="off" spellcheck="false"><button type="button">New key</button></div>
<div class="pr"><span>message</span><span class="pm"></span></div><div class="pr"><span>key</span><span class="pk"></span></div><div class="pr"><span>ciphertext</span><span class="pc"></span></div>
<p>Each ciphertext bit is the message bit XOR the key bit. Press "New key" and the same message gives a completely different ciphertext.</p></div>
:::

It has two limits. The key must be as long as the message, and it can be used only once.

**Shannon's theorem.** Any perfectly secret scheme has at least as many keys as messages. If there were fewer, then decrypting a fixed $c$ under every key would miss some message $m$. Seeing $c$ would rule out $m$, and that is information.

::: q PS1.22 | One-time pad without the zero key | count | easy
With the key $k=0^\ell$ the one-time pad sends the message in the clear. So someone suggests choosing $k$ uniformly from the *nonzero* strings. Is the scheme still perfectly secret?
== ask
If the pad's key happens to be 000...0, then $c=m\oplus0=m$ and the message goes out openly. It looks like a good idea to ban this key. Decide whether the pad is still perfect after the ban.
== use
If the zero key never happens, what does the attacker know for sure when it sees $c$?
== idea
Take messages of only 2 bits, so that we can list everything. With all four keys, the ciphertext 01 could have come from any message.

| Key | Message that gives 01 |
|---|---|
| 00 | 01 |
| 01 | 00 |
| 10 | 11 |
| 11 | 10 |

Now ban the key 00. The first row goes away. Nobody can get the ciphertext 01 from the message 01 any more. So when Eve sees 01, she knows for sure that the message is **not** 01. That is information, so the scheme is not perfect.

But is it not dangerous to send the message openly? No, because Eve cannot know that it happened. When she sees 01, the true message could be any of the four. The "bad" key is one of the reasons why she cannot rule anything out.
== write
- No, it is not perfectly secret.
- Since $k\ne 0^\ell$, we always have $c=m\oplus k\ne m$. So a ciphertext $c$ rules out the message $m=c$.
- Take $M$ uniform on $\bits^\ell$ and fix any $c$. Then $\Pr[M=c]=2^{-\ell}$ but $\Pr[M=c\mid C=c]=0$.
- The two are different, so the definition fails.
- It also breaks Shannon's bound. There are $2^\ell-1$ keys but $2^\ell$ messages.
- The original worry is mistaken. An attacker that sees $c$ in the real one-time pad cannot tell that the key was $0^\ell$, because every other message gives the same $c$ under some other key.
:::

::: q PS1.11 | Hiding messages of different lengths | count | medium
The message space is $\M=\bits^{\le\ell}$, all nonempty strings of length at most $\ell$. (a) $\Gen$ picks a uniform $k\in\bits^\ell$ and $\Enc_k(m)=k_{|m|}\oplus m$, where $k_t$ is the first $t$ bits of $k$. Show this is not perfectly secret. (b) Design a perfectly secret scheme for $\M$.
== ask
Messages can now be long or short, up to $\ell$ bits. The scheme uses only as much of the key as the message needs. Show that something still leaks, and then design a version that leaks nothing.
== use
Look at the length of the ciphertext. To hide the length, make all messages equally long before encrypting.
== idea
What leaks is the **length**. If the only possible messages are "yes" and "absolutely not", Eve does not have to decrypt anything. She can tell them apart by the length of the ciphertext. The pad hides which letters were sent, but not how many.

To prove it, compare a 1-bit message with a 2-bit message. A given 1-bit ciphertext comes from the first with chance $\frac12$ and can never come from the second. The definition requires these two chances to be equal, and they are not.

The repair is the one that a post office would suggest. Put every letter into the same size of envelope. Before encrypting, add extra bits at the end until all messages are equally long. Bob must be able to find where the real message stops. Put a single 1 there as a marker and fill the rest with 0s.

With $\ell=4$, for example, the message 10 becomes 10100 and the message 0 becomes 01000. Both now have 5 bits. Bob undoes this by deleting the 0s at the end and then the last 1. After the padding you can use an ordinary one-time pad with a 5-bit key. All ciphertexts now have 5 bits and each one is equally likely for every message.
== write
**(a)**

- The ciphertext has the same length as the message. So the length leaks.
- Take $m_0=0$ and $m_1=00$, with $\ell\ge 2$. Let $c=0$, a single bit.
- $\Pr[\Enc_K(m_0)=c]=\frac12$, but $\Pr[\Enc_K(m_1)=c]=0$ because every encryption of $m_1$ has two bits.
- The two differ, so the scheme is not perfectly secret.

**(b)**

- **Pad to a fixed length.** Define $\mathrm{pad}(m)=m\cat 1\cat 0^{\ell-|m|}$. It always has $\ell+1$ bits.
- **$\Gen$** picks a uniform $k\in\bits^{\ell+1}$. **$\Enc_k(m)=k\oplus\mathrm{pad}(m)$.**
- **$\Dec_k(c)$** computes $c\oplus k$, then deletes the trailing zeros and the last 1.
- **Correct.** The last 1 in $\mathrm{pad}(m)$ marks the end of $m$, so different messages have different pads and $m$ is recovered exactly.
- **Secret.** For every $m$ and every $c\in\bits^{\ell+1}$, $\Pr[\Enc_K(m)=c]=\Pr[K=c\oplus\mathrm{pad}(m)]=2^{-(\ell+1)}$. This does not depend on $m$.
:::

::: q PS1.8 | Any key distribution can be made uniform | count | medium
$(\Gen,\Enc,\Dec)$ has a key $K$ from an arbitrary distribution over a finite set. Prove there is an equivalent scheme $(\Gen',\Enc',\Dec')$ whose key is uniform over some set $\mathcal K'$, such that for all $m,c$ we have $\Pr[C=c\mid M=m]=\Pr[C'=c\mid M=m]$.
== ask
In some scheme the keys are not equally likely. Perhaps key A is chosen $\frac34$ of the time and key B $\frac14$ of the time. Show that we can always rewrite the scheme so that all keys are equally likely. Every ciphertext must keep the same probability as before.
== use
$\Gen$ is an algorithm, so its output is decided by the random coins it flips. Those coins *are* uniform.
== idea
Ask how a computer would choose A with chance $\frac34$. It has only fair coins. It tosses two of them. For 00, 01 and 10 it takes A, and for 11 it takes B.

Now call the **coin tosses** the key. There are four keys, 00, 01, 10 and 11, and all are equally likely. Before encrypting, Alice and Bob both look up which old key the tosses stand for. Then they use the old scheme.

Nothing has changed for Eve. The old key A is still used $\frac34$ of the time and B $\frac14$ of the time. So every ciphertext appears as often as earlier.

The exam answer says exactly this with symbols. $\rho$ (rho) is the string of coin tosses. $\Gen(\rho)$ is the old key that these tosses stand for. The long equation in the middle only says "add up over all old keys $k$, the chance that $k$ is used times the chance that $k$ gives $c$".
== write
- $\Gen$ is a randomised algorithm. Let $\rho\in\bits^r$ be the coins it uses. Write $\Gen(\rho)$ for the key it outputs on coins $\rho$. This part has no randomness left.
- **New scheme.** Let $\mathcal K'=\bits^r$. $\Gen'$ outputs a uniform $\rho\in\mathcal K'$.
- $\Enc'(\rho,m)=\Enc(\Gen(\rho),m)$ and $\Dec'(\rho,c)=\Dec(\Gen(\rho),c)$.
? The new key is the coins. Both sides first turn the coins into the old key, then run the old scheme.
- **Condition 1.** The key $\rho$ is uniform over $\mathcal K'$ by definition.
- **Condition 2.** When $\rho$ is uniform, $\Gen(\rho)$ has exactly the distribution of the old key $K$. So for all $m$ and $c$,
- $$\Pr[C'=c\mid M=m]=\sum_{k}\Pr_\rho[\Gen(\rho)=k]\cdot\Pr[\Enc(k,m)=c]$$
- $$=\sum_k\Pr[K=k]\cdot\Pr[\Enc(k,m)=c]=\Pr[C=c\mid M=m].$$
? Split over which old key came up, then replace $\Pr_\rho[\Gen(\rho)=k]$ by $\Pr[K=k]$, since they are equal.
- **Correctness.** $\Dec'(\rho,\Enc'(\rho,m))=\Dec(k,\Enc(k,m))=m$ with $k=\Gen(\rho)$.
== note
Example. If $\Gen$ outputs key A with probability $\frac34$ and key B with $\frac14$, use two coins and let 00, 01, 10 mean A and 11 mean B. The proof needs $\Gen$ to use a fixed finite number of coins $r$, which is what "algorithm" means here.
:::

::: q PS1.10 | A scheme that is safe for two messages | count | medium
A scheme is **2-time perfectly secure** if for all $m_1\ne m_2$, all $m_1'\ne m_2'$ and all $c_1,c_2$, the probability that $\Enc(K,m_1)=c_1$ and $\Enc(K,m_2)=c_2$ is the same as for $m_1',m_2'$.

Over $\Z_{23}$, the key is uniform $a,b\in\Z_{23}$, $\Enc((a,b),m)=am+b\bmod 23$, and $\Dec$ computes $(c-b)a^{-1}$, or an error if $a$ has no inverse. (a) Prove $\Pr[\Dec(K,\Enc(K,m))=m]=\frac{22}{23}$. (b) Prove the scheme is 2-time secure.
== ask
Here the key is used for **two** different messages, and we want both to stay hidden. Arithmetic is mod 23, on the numbers 0 to 22. The key is a pair $(a,b)$ and the ciphertext is $am+b$. First show that decryption works with chance $\frac{22}{23}$. Then show that two ciphertexts together tell nothing about the two messages.
== use
Two points with different $x$ determine exactly one line. Count the keys that match.
== idea
$y=ax+b$ is the straight line from school. Here the key chooses a secret line and the message is the $x$ value. The ciphertext is the height of the line at that $x$.

For (a), decrypting means solving $am+b=c$ for $m$, where you subtract $b$ and then divide by $a$. The division fails only when $a=0$, because then the line is flat and every message has the same height. That is one bad value of $a$ out of 23, so decryption works with chance $\frac{22}{23}$.

For (b), imagine that Eve has seen two heights $c_1$ and $c_2$ and wonders whether the messages were 5 and 9. Is there a line that has height $c_1$ at 5 and height $c_2$ at 9? There is exactly one, since two points fix a line. If she tries the messages 2 and 7 instead, she again finds exactly one line. Every pair of different messages is explained by one key out of $23\cdot23=529$. No pair fits better than any other and Eve has learnt nothing.

In the written proof you find that one line by school algebra. Subtracting one equation from the other removes $b$ and gives you $a$, after which $b$ follows.
== write
**(a)**

- 23 is prime, so $a$ has an inverse mod 23 exactly when $a\ne 0$.
- If $a\ne 0$, $\Dec$ gives $(am+b-b)\cdot a^{-1}=m$, which is correct.
- If $a=0$, $\Dec$ outputs an error, which is not $m$.
- So the probability is $\Pr[a\ne 0]=\frac{22}{23}$.

**(b)**

- Fix $m_1\ne m_2$ and any $c_1,c_2$. Count the keys with $am_1+b=c_1$ and $am_2+b=c_2$.
- Subtract the equations. This gives $a(m_1-m_2)=c_1-c_2$.
- $m_1-m_2\ne 0$, so it has an inverse mod 23. Then $a=(c_1-c_2)(m_1-m_2)^{-1}$ is forced.
- Then $b=c_1-am_1$ is forced as well. So **exactly one** key $(a,b)$ matches.
- There are $23^2=529$ equally likely keys, so the probability is $\frac1{529}$.
- This number does not depend on $m_1,m_2$ (or on $c_1,c_2$). So it is the same for $m_1',m_2'$, and the scheme is 2-time secure.
== note
Three messages would break it, because two points give away the line.
:::

::: q PS1.24 | No scheme hides two messages completely | count | medium
Prove that no encryption scheme can satisfy this definition of perfect secrecy for two messages. For all distributions over $\M\times\M$, all $m_1,m_2$ and all $c_1,c_2$ with $\Pr[C_1=c_1\wedge C_2=c_2]>0$, we have

$$\Pr[M_1{=}m_1\wedge M_2{=}m_2\mid C_1{=}c_1\wedge C_2{=}c_2]=\Pr[M_1{=}m_1\wedge M_2{=}m_2].$$
== ask
Show that no cipher can be perfect for two messages if the two messages are allowed to be **the same**. Here "perfect" would mean that after seeing both ciphertexts, Eve's belief about the pair of messages has not changed at all.
== use
What do you learn if the two ciphertexts are the same string? Compare with [[PS1.10]], which carefully demanded $m_1\ne m_2$.
== idea
Suppose Eve sees two ciphertexts and they are exactly the same string. Both were made with the same key. When Bob decrypts them, he does the same calculation twice and gets the same message. So the two messages must have been equal.

Eve has now learnt a fact, "message 1 = message 2". She did not know it earlier. So the cipher is not perfect for pairs.

The proof only makes this precise.

1. Let both messages be random, so that any pair $(m_1,m_2)$ has a chance greater than 0 before Eve looks.
2. Show that equal ciphertexts can really happen. They can, when the same message is sent twice.
3. When they happen, a pair with $m_1\ne m_2$ has chance 0. Earlier it was more than 0. So the belief changed.

Compare this with [[PS1.10]]. The definition used there covers only two *different* messages, and that is why a scheme could exist.

The symbol $\wedge$ means "and".
== write
- Suppose a scheme satisfies it, with $|\M|\ge 2$. Let $(M_1,M_2)$ be uniform on $\M\times\M$, both encrypted with the same key $k$.
- Pick a message $m$, a key $k$ and a ciphertext $c$ with $\Pr[\Enc_k(m)=c]>0$. Then $\Pr[C_1=c\wedge C_2=c]>0$.
? With positive probability the key is $k$ and both messages are $m$.
? Each encryption then gives $c$ with positive probability, separately. So both give $c$ with positive probability.
- Now take any two different messages $m_1\ne m_2$. If $C_1=C_2=c$, then decrypting $c$ with the key gives one single message.
- By correctness that message is both $M_1$ and $M_2$, so $M_1=M_2$.
- Hence, given $C_1=C_2=c$, the probability of $M_1=m_1\wedge M_2=m_2$ is 0.
- But $\Pr[M_1=m_1\wedge M_2=m_2]=1/|\M|^2>0$. The two sides differ, which is a contradiction.
:::

## 1.3 Is it negligible? {#negl-questions 50}

### In simple words

Read [[B.3]] once more before this section. A function is negligible when it becomes smaller than $\frac1n$, $\frac1{n^2}$, $\frac1{n^3}$ and all the others of this kind, if you wait long enough.

There is one trick that solves almost every question. **Rewrite the function as $n$ to the power minus something.** Then look only at that something.

- $n^{-5}$ has the power 5, which stays 5 forever. So it is not negligible, because it never goes below $n^{-6}$.
- $n^{-\log n}$ has the power $\log n$. It slowly passes 5, then 6, then 100. So it is negligible.

To rewrite, use $n=2^{\log n}$, which is just the meaning of $\log$. For example $2^{-3\log n}=(2^{\log n})^{-3}=n^{-3}$.

The definition and the quick test are in [[B.3]]. To **prove** $f$ is negligible, take any $c$ and show $f(n)<n^{-c}$ for large $n$. To **disprove** it, find one $c$ with $f(n)\ge n^{-c}$ for infinitely many $n$.

::: q PS1.6 | Negligible or not? | compute | medium
(a) $f,g$ are negligible and $p$ is a polynomial with $p(n)>0$. Are these negligible? (i) $f(n)+g(n)$, (ii) $f(n)\cdot p(n)$, (iii) $f(n)=f'(n)\cdot p(n)$ for some negligible $f'$ and some polynomial $p$, always?

(b) Prove or disprove for each. (i) $1/2^{100\log n}$, (ii) $1/(\log n)^{\log n}$, (iii) $n^{-100}+2^{-n}$, (iv) $1.01^{-n}$, (v) $2^{-(\log n)^2}$, (vi) $2^{-\sqrt n}$, (vii) $2^{-\sqrt{\log n}}$, (viii) $1/(\log n)!$
== ask
You get a list of functions. For each one, say whether it becomes smaller than every $\frac1{n^c}$ in the end. Part (a) asks what happens when you add a negligible function to another, or multiply it by a polynomial.
== use
Rewrite everything as $n^{-e(n)}$ with the rule $2^{\log n}=n$. It is negligible exactly when $e(n)$ grows without limit.
== idea
**Part (a).** Two tiny things added together are still tiny. And multiplying by a polynomial does not change that. Suppose you multiply by $n^3$. Since $f$ is below $n^{-100}$ in the end, the product is below $n^{-97}$. The same works with any number in place of 100, so the product is still negligible. In the proof we take the bound on $f$ a little smaller than needed, $n^{-(c+d)}$, so that after multiplying by $n^d$ we still land below $n^{-c}$.

**Part (b).** Write each as $n^{-\text{power}}$ and ask whether the power keeps growing.

| Function | The power | Grows forever? | Negligible? |
|---|---|---|---|
| $1/2^{100\log n}$ | 100 | no | no |
| $1/(\log n)^{\log n}$ | $\log\log n$ | yes, slowly | yes |
| $n^{-100}+2^{-n}$ | about 100 | no | no |
| $1.01^{-n}$ | about $0.014n/\log n$ | yes | yes |
| $2^{-(\log n)^2}$ | $\log n$ | yes | yes |
| $2^{-\sqrt n}$ | $\sqrt n/\log n$ | yes | yes |
| $2^{-\sqrt{\log n}}$ | less than 1 | no | no |
| $1/(\log n)!$ | about $\frac12\log\log n$ or more | yes | yes |

The word "slowly" does no harm. By the definition it is enough that the power crosses every number at some point. It does not matter if $n$ has to be huge for that.

$\log\log n$ means the log of the log. For the last row, $m!$ is $1\cdot2\cdot3\cdots m$, and half of those factors are bigger than $m/2$. This gives a lower limit on how big $m!$ is.
== write
**(a)**

- **(i) Negligible.** Take any $c$. For large $n$, $f(n)<n^{-(c+1)}$ and $g(n)<n^{-(c+1)}$. So the sum is below $2n^{-(c+1)}\le n^{-c}$ for $n\ge 2$.
- **(ii) Negligible.** For large $n$, $p(n)\le n^d$ for some constant $d$. Take any $c$. For large $n$, $f(n)<n^{-(c+d)}$. So $f(n)p(n)<n^{-(c+d)}n^d=n^{-c}$.
- **(iii) Yes, always.** This is the same statement as (ii) with $f'$ in place of $f$.

**(b)**

- **(i) Not negligible.** $2^{100\log n}=n^{100}$, so $f(n)=n^{-100}$. It is not below $n^{-101}$.
- **(ii) Negligible.** $(\log n)^{\log n}=2^{\log n\cdot\log\log n}=n^{\log\log n}$, so $f(n)=n^{-\log\log n}$. The exponent $\log\log n$ passes every constant $c$.
? Use $x=2^{\log x}$ with $x=\log n$. Then $x^{\log n}=2^{\log x\cdot\log n}$.
? Use $2^{\log n}=n$ to turn $2^{\log n\cdot\log\log n}$ into $n^{\log\log n}$.
- **(iii) Not negligible.** $f(n)\ge n^{-100}$, so it is never below $n^{-101}$ for $n>1$.
- **(iv) Negligible.** $1.01^{-n}=2^{-n\log 1.01}=n^{-e(n)}$ with $e(n)=\frac{n\log 1.01}{\log n}$. This grows without limit.
- **(v) Negligible.** $2^{-(\log n)^2}=(2^{\log n})^{-\log n}=n^{-\log n}$, and $\log n$ passes every $c$.
- **(vi) Negligible.** $2^{-\sqrt n}=n^{-\sqrt n/\log n}$, and $\sqrt n/\log n$ grows without limit.
- **(vii) Not negligible.** For $n\ge 2$, $\sqrt{\log n}\le\log n$. So $f(n)\ge 2^{-\log n}=n^{-1}$, which is not below $n^{-2}$.
- **(viii) Negligible.** Write $m=\log n$. At least $m/2$ of the factors of $m!$ are at least $m/2$, so $m!\ge(m/2)^{m/2}$.
? For even $m$, the factors $m/2+1,\dots,m$ are $m/2$ numbers, each above $m/2$.
- Then $(m/2)^{m/2}=2^{\frac m2\log\frac m2}=n^{\frac12(\log\log n-1)}$. The exponent grows without limit, so $1/(\log n)!$ is negligible.
:::

::: q PS1.26 | The log n boundary | compute | medium
Let $g(n)=2^{-f(n)}$. (a) Prove that if $f(n)=\omega(\log n)$ then $g$ is negligible. (b) Prove that if $f(n)=O(\log n)$ then $g$ is not negligible.
== ask
Look at $2^{-f(n)}$. How fast must the exponent $f(n)$ grow for this to be negligible? Show that the border is exactly $\log n$.
== use
Write out what $\omega$ and $O$ mean. $f=\omega(\log n)$ says that for every $c$, $f(n)>c\log n$ for large $n$. $f=O(\log n)$ says that for some $c$, $f(n)\le c\log n$ for large $n$.
== idea
Start from the rule $2^{-c\log n}=n^{-c}$. It says that comparing the exponent with $c\log n$ is the same thing as comparing the function with $n^{-c}$. The whole question is an application of it.

If $f(n)$ grows past $c\log n$ for **every** $c$, then $2^{-f(n)}$ falls below $n^{-c}$ for every $c$. This is precisely the definition of negligible. If on the other hand $f(n)$ stays below $c\log n$ for even one $c$, then $2^{-f(n)}$ stays above that $n^{-c}$ forever and cannot be negligible.

The two symbols in the question are shorthand for these two cases. $f=\omega(\log n)$, read "little omega", means that $f$ grows faster than every multiple of $\log n$. The other one, $f=O(\log n)$, is read "big O" and means that it stays within some multiple of it. Once you have written out what they mean, the proof takes two lines.

Be careful with the direction of the inequality, because a bigger exponent makes $2^{-\text{exponent}}$ smaller.
== write
**(a)**

- Take any $c>0$. Since $f=\omega(\log n)$, there is an $N$ with $f(n)>c\log n$ for all $n>N$.
- Then $g(n)=2^{-f(n)}<2^{-c\log n}=n^{-c}$ for all $n>N$.
- $c$ was arbitrary, so $g$ is negligible.

**(b)**

- Since $f=O(\log n)$, there are constants $c$ and $N$ with $f(n)\le c\log n$ for all $n>N$.
- Then $g(n)=2^{-f(n)}\ge 2^{-c\log n}=n^{-c}$ for all $n>N$.
- A negligible function must drop below $n^{-c}$ for large $n$. $g$ never does, so it is not negligible.
:::

## 1.4 One-way functions {#owf 105}

### In simple words

Mixing blue and yellow paint to get green takes a second. Separating the green back into blue and yellow is hopeless. A **one-way function** is like that. Computing $f(x)$ from $x$ is quick, but nobody can go from $f(x)$ back to an $x$ in reasonable time.

A common example is multiplying two large primes. Your phone does it at once. Finding the two primes from the product is believed to take longer than anyone can wait when they have hundreds of digits.

Websites use the same idea for passwords. They store $f(\text{password})$. When you log in they compute $f$ again and compare. A thief who steals the list gets only the outputs.

**A point that decides most of these questions.** "One-way" only means that you cannot recover a whole input. Parts of the input may still be visible in the output. A function may print half of $x$ openly and still be one-way, because the other half remains hard to find. This looks like cheating, and it is exactly how we build counterexamples.

"Prove or disprove" questions say "for every one-way $f$". So to disprove, you need only **one** strange $f$, and you are allowed to design it yourself.

::: def One-way function
$f$ is **one-way** if it is easy to compute, and for every PPT adversary $\adv$ the chance of winning this game is negligible.
:::

::: game The inversion game
C: Picks a uniform $x\leftarrow\bits^n$.
C> $y=f(x)$
A: Looks for any input that maps to $y$.
A> $x'$
W: The adversary wins if $f(x')=y$. It does not have to find the original $x$.
:::

::: reading
"Hard to invert" is about a **random** $x$, so it is about the average case. And finding *any* input that gives $y$ counts as a win. Both points matter in the questions below.

One-way does not mean that $f$ hides everything about $x$. If $f$ is one-way, then so is $f'(x_1,x_2)=f(x_1)\cat x_2$, which prints half of its input in the clear.
:::

**Two standard building blocks for counterexamples.** Let $h$ be one-way on $n$ bits. Both of these are one-way on $2n$ bits, since inverting them means inverting $h$.

- $(x_1,x_2)\mapsto 0^n\cat h(x_1)$, which ignores half the input and wastes half the output.
- $(x_1,x_2)\mapsto h(x_1)\cat x_2$, which leaks half the input.

A **hard-core predicate** is the one bit of $x$ that $f(x)$ really does hide.

::: def Hard-core predicate
$b:\bits^*\to\bits$ is **hard-core** for $f$ if $b(x)$ is easy to compute from $x$, but for every PPT $\adv$, $\Pr[\adv(f(x))=b(x)]\le\frac12+\negl(n)$.
:::

Guessing a bit is right half the time. So hard-core means that seeing $f(x)$ does not help to guess $b(x)$.

**Goldreich–Levin theorem.** For any one-way $f$, let $f'(x,r)=f(x)\cat r$. Then the bit $\langle x,r\rangle=x_1r_1\oplus\dots\oplus x_nr_n$ is hard-core for $f'$. So every one-way function can be given a hard-core bit.

::: q PS1.27 | Which modifications stay one-way? | counter | hard
$f$ is a length-preserving one-way function. Prove or give a counterexample for the one-wayness of (a) $f(f(x))$, (b) $f_1(x,y)=f(x)\cat f(x\oplus y)$, (c) $f_2(x)=f(x)\cat x_{[1:\log|x|]}$, (d) $f_3(x)=f(x)_{[1:|x|-1]}$, (e) $f_4(x)=f(x)\oplus x$.
== ask
Somebody takes a one-way function $f$ and changes it in five ways. For each way, is the result always one-way? If yes, prove it. If not, design a one-way $f$ for which the changed function is easy to invert.

In (a) $f$ is applied twice. (b) gives two outputs. (c) also prints the first few bits of $x$. (d) cuts off the last output bit. (e) XORs the input onto the output.
== use
(a), (d) and (e) fail. (b) and (c) are fine. For the failures, use an $f$ whose output starts with many zeros, or that behaves specially on a tiny set of inputs.
== idea
**(a) Fails.** Design $f$ so that its output starts with many zeros, and so that it only uses the first half of its input. After the first round, the first half is all zeros. The second round uses only that half, so it always gets the same input. The final output never changes, and any input is a correct answer.

**(b) Always works.** The second value, $f(x\oplus y)$, is about a completely random string that has nothing to do with $x$. Here $y$ is the pad. An attacker on $f$ can make such a second value on his own. So it gives no help.

**(c) Always works.** Only $\log n$ bits are printed, and these have just $2^{\log n}=n$ possible values. An attacker on $f$ could simply guess them and would be right one time in $n$. If the printed bits helped a lot, guessing them would help too, and $f$ would not be one-way.

**(d) Fails.** Design $f$ with two kinds of inputs. For almost all inputs it does hard work and ends its output with 0. For a tiny set of inputs it prints the input openly and ends with 1. From the last bit you can see which kind it was. Cut off that bit, and a hard output looks just like an easy one. So the attacker always answers with an easy input.

**(e) Fails.** Take the $f$ from (a), whose output is zeros followed by $h(x_1)$. XOR with $x=x_1\cat x_2$ puts $x_1$ openly where the zeros were. Knowing $x_1$, you compute $h(x_1)$ and peel off $x_2$.
== write
**(a) Not necessarily one-way**

- Let $h$ be one-way on $n$ bits. For $|x_1|=|x_2|=n$ define $f(x_1\cat x_2)=0^n\cat h(x_1)$.
- $f$ is one-way. Given $y=h(x_1)$, an inverter for $f$ run on $0^n\cat y$ returns $x_1'\cat x_2'$ with $h(x_1')=y$.
- But $f(f(x_1\cat x_2))=f(0^n\cat h(x_1))=0^n\cat h(0^n)$. This is the same constant for every $x$, so any input inverts it.

**(b) One-way**

- Suppose $\adv$ inverts $f_1$ with probability $\varepsilon$. Build $\red$ that inverts $f$ on input $y=f(x)$.
- $\red$ picks a uniform $z$ and gives $\adv$ the value $y\cat f(z)$.
- This looks exactly right to $\adv$.
? In the real game the two values are $x$ and $x\oplus y'$ with $y'$ uniform. By the masking fact these are independent and uniform, just like $x$ and $z$.
- $\adv$ returns $(a,b)$ with $f(a)=y$ with probability $\varepsilon$. $\red$ outputs $a$. So $\varepsilon$ is negligible.

**(c) One-way**

- Suppose $\adv$ inverts $f_2$ with probability $\varepsilon$. On input $y=f(x)$, $\red$ guesses $\log n$ uniform bits $s$ and runs $\adv(y\cat s)$.
- With probability $2^{-\log n}=\frac1n$ the guess equals the first bits of $x$. Then the input is a correct $f_2(x)$, and $\adv$ succeeds with probability $\varepsilon$.
- So $\red$ inverts $f$ with probability at least $\varepsilon/n$. This must be negligible, so $\varepsilon$ is negligible.

**(d) Not necessarily one-way**

- Let $h$ be one-way on $n/2$ bits, and write $x=x_1\cat x_2$ in halves. Define $f(x)$ by two cases.
- If $x_2\ne 0^{n/2}$, output $0^{n/2-1}\cat h(x_1)\cat 0$. If $x_2=0^{n/2}$, output $0^{n/2-1}\cat x_1\cat 1$.
- $f$ is one-way. The second case has probability only $2^{-n/2}$. In the first case the output ends in 0, so inverting it means inverting $h$.
- But $f_3$ cuts off the last bit. Given $0^{n/2-1}\cat z$, output $x'=z\cat 0^{n/2}$. Then $f_3(x')=0^{n/2-1}\cat z$, so this always inverts $f_3$.
? The last bit was the only thing separating the easy case from the hard one. Without it, the easy case provides a valid input for every output.

**(e) Not necessarily one-way**

- Use the function from (a), $f(x_1\cat x_2)=0^n\cat h(x_1)$, which is one-way.
- Then $f_4(x_1\cat x_2)=x_1\cat(h(x_1)\oplus x_2)$.
- To invert $u\cat v$, output $x_1=u$ and $x_2=v\oplus h(u)$. This always works.
== note
Part (d) is the hard one. It is tempting to write a reduction that gives $\adv$ the truncated $f(x)$, and to assume that the returned $x'$ also matches the missing last bit. The counterexample shows an inverter that gets that bit wrong almost every time.
:::

::: q PS1.14 | No single bit is always hard-core | counter | hard
Assume one-way functions exist. (a) Construct a one-way $f$ for which the first bit $x_1$ is not hard-core. (b) A predicate $b$ is **universal** if it is hard-core for every one-way function. Prove that no universal hard-core predicate exists. (c) Could there be a one-way function for which none of the individual input bits is hard-core? Construct one.
== ask
A one-way function hides $x$ as a whole. A **hard-core bit** is a single yes/no fact about $x$ that stays hidden even from someone who has $f(x)$. Show that no fixed bit is hard-core for all one-way functions. Then show that for some one-way functions no input bit is hard-core at all.
== use
Give the bit away in the output. Losing one bit can only double an inverter's success, because the bit could have been guessed anyway.
== idea
For (a), take any one-way $g$ and build an $f$ that prints the first bit of its input openly and applies $g$ to the rest. Finding the rest is as hard as before, so $f$ is still one-way, although everybody can read the first bit.

Part (b) turns this into a trap. If somebody claims that their bit $b(x)$ works for every one-way function, we answer with $f(x)=g(x)\cat b(x)$. That very bit is then part of the output. We only have to check that $f$ is still one-way. It is, because an attacker on $g$ could have guessed a single bit by tossing a coin. Printing it can at most double his success.

In (c) we want one function that spoils all the bits. Let $f$ also take a random position $j$ and print the bit of $x$ at that position. Only one bit leaks each time, so $f$ remains one-way for the same reason as in (b).

Now suppose you want to guess bit 5. With chance $\frac1n$ the printed position happens to be 5 and you simply read the answer. In all other cases you toss a coin. Taken together you are right with chance $\frac12+\frac1{2n}$. The extra $\frac1{2n}$ may look tiny, but $\frac1{2n}$ is one over a polynomial and so it is not *negligible*. Bit 5 is therefore not hard-core, and the same argument works for every position.
== write
Let $g$ be a one-way function.

**(a)**

- Define $f(x_1,\dots,x_n)=x_1\cat g(x_2,\dots,x_n)$.
- $f$ is one-way. An inverter for $f$ gives an inverter for $g$. On input $y$, pick a random bit $x_1$, run it on $x_1\cat y$ and drop the first bit of the answer.
- $x_1$ is the first bit of the output, so it is predicted with probability 1. It is not hard-core.

**(b)**

- Suppose $b$ is universal. Define $f(x)=g(x)\cat b(x)$. It is computable in polynomial time because $b$ is.
- **$f$ is one-way.** Suppose $\adv$ inverts $f$ with probability $\varepsilon$. Given $y=g(x)$, $\red$ picks a random bit $\beta$ and runs $\adv(y\cat\beta)$.
- With probability $\frac12$, $\beta=b(x)$ and the input is correct. So $\red$ inverts $g$ with probability at least $\varepsilon/2$, and $\varepsilon$ is negligible.
- **$b$ is not hard-core for $f$.** It is the last bit of $f(x)$. So $b$ is not universal, a contradiction.

**(c)**

- Yes. Let the input be $(x,j)$ where $x\in\bits^n$ and $j$ is an index in $\{1,\dots,n\}$ written with $\log n$ bits. Define $f(x,j)=g(x)\cat j\cat x_j$.
- **One-way.** As in (b), guess the one bit $x_j$. The loss is a factor of 2.
- **Bits of $x$ are not hard-core.** To predict $x_i$ from $g(x)\cat j\cat x_j$, output the last bit if $j=i$, and a random bit otherwise.
- The success probability is $\frac1n\cdot 1+\left(1-\frac1n\right)\cdot\frac12=\frac12+\frac1{2n}$.
? The index $j$ is uniform, so $j=i$ happens with probability $1/n$.
- $\frac1{2n}$ is not negligible, so $x_i$ is not hard-core. This holds for every $i$.
- The bits of $j$ are printed in the output, so they are not hard-core either.
== note
This does not contradict Goldreich–Levin. That theorem gives a hard-core bit that depends on fresh randomness $r$ added to the function.
:::

::: q PS1.18 | One-way functions and P versus NP | reduce | hard
(1) Show that if one-way functions exist then $\mathsf P\ne\mathsf{NP}$. (2) Assume $\mathsf P\ne\mathsf{NP}$. Show there is an $f$ that is computable in polynomial time and hard to invert in the worst case (no PPT $\adv$ has $\Pr_x[f(\adv(f(x)))=f(x)]=1$), but is not one-way.
== ask
**P** is the set of yes/no problems that a computer can solve quickly. **NP** is the set of problems where a "yes" can be *checked* quickly if somebody hands you the solution, like a filled Sudoku. Nobody knows whether they are the same, but almost everyone believes that they are not.

(1) Show that if one-way functions exist, then P and NP are different. (2) Show that "cannot always be inverted" is a weaker thing than "one-way".
== use
(1) Find the input one bit at a time, using an NP question for each bit. (2) Use satisfiability. Let $f$ print a formula and whether a given assignment satisfies it.
== idea
For (1), suppose that P = NP, so that anything which is quick to check is also quick to solve. Given $y$, we are looking for an $x$ with $f(x)=y$. Checking a proposed $x$ is quick because you only compute $f(x)$.

We can then find $x$ as in the game of twenty questions. First ask whether some $x$ that starts with 0 gives $y$. If the answer is yes, the first bit is 0, and otherwise it must be 1. Then ask the same about the second bit, and carry on until all $n$ bits are known. Each of these is an NP question, which we can now answer quickly. So every function could be inverted and none would be one-way.

For (2), we need a function that cannot be inverted *every* time although it can be inverted *often*. Let the input be a logic formula together with true/false values for its variables. Let the output be the formula together with its result.

- Inverting it every time is hard. If you are given "this formula, true", you would have to find values that make it true. That is the satisfiability problem, the most famous of all NP problems.
- Inverting it often is easy, because you can put in random values and hope. If a share $p$ of all values makes the formula true, your result agrees with the given one with chance $p^2+(1-p)^2$. This is never below $\frac12$.

A lock that opens for half of the thieves is not much of a lock. That is why the definition of one-way asks for a function that is hard *on average*.
== write
**(1)**

- Assume $\mathsf P=\mathsf{NP}$ and let $f$ be any polynomial-time function. We invert it.
- Let $L$ be the set of all $(y,1^n,z)$ for which some $w$ has $|z\cat w|=n$ and $f(z\cat w)=y$. In words, $z$ can be completed to an input that gives $y$.
- $L\in\mathsf{NP}$, since $w$ is a short proof that can be checked by computing $f$. So $L\in\mathsf P$ by assumption.
- Given $y=f(x)$, start with $z$ empty. Repeat $n$ times. If $(y,1^n,z\cat 0)\in L$, append 0, otherwise append 1.
? At every step, $z$ can be completed to a valid input. If appending 0 does not allow it, then appending 1 must.
- After $n$ steps $f(z)=y$. So $f$ is inverted with probability 1 in polynomial time, and it is not one-way.
- So if one-way functions exist, $\mathsf P\ne\mathsf{NP}$.

**(2)**

- Read the input as $(\phi,a)$, a Boolean formula and an assignment of its variables. Define $f(\phi,a)=(\phi,\phi(a))$, where $\phi(a)\in\bits$ is the truth value.
- It is computable in polynomial time.
- **Worst-case hard.** Suppose a PPT $\adv$ inverts $f$ with probability exactly 1. Then it succeeds on every input and for every setting of its coins, so fix the coins to 0.
- Use it to decide satisfiability. Given $\phi$, run $\adv(\phi,1)$ and check whether the returned $a$ satisfies $\phi$.
? If $\phi$ is satisfiable, $(\phi,1)$ is a real output of $f$, so $\adv$ must return a satisfying assignment.
? If $\phi$ is not satisfiable, the check fails whatever $\adv$ returns.
- That puts an NP-complete problem in $\mathsf P$, which contradicts $\mathsf P\ne\mathsf{NP}$.
- **Not one-way.** Given $(\phi,v)$, output $(\phi,a')$ for a uniform $a'$.
- Let $p$ be the fraction of assignments that satisfy $\phi$. The value $v$ came from a uniform $a$, so $\Pr[\phi(a')=\phi(a)]=p^2+(1-p)^2\ge\frac12$.
? Both are 1 with probability $p^2$, and both are 0 with probability $(1-p)^2$.
? $p^2+(1-p)^2$ equals $\frac12+2\left(p-\frac12\right)^2$, which is at least $\frac12$.
- So this simple inverter succeeds at least half the time, and $f$ is not one-way.
:::

## 1.5 The discrete logarithm {#dlog 80}

### In simple words

Take the powers of 3 modulo 7. They are $3,2,6,4,5,1$, and then they repeat. Every number from 1 to 6 appears once, in a jumbled order.

Going forward is easy. $3^4=81=11\cdot7+4$, so $3^4\equiv4$. Now go backwards. "3 to the power of what gives 5?" You cannot see this from the number 5, so you go through the list until you find it. The answer here happens to be 5 itself, since $3^5\equiv5$. This power is called the **discrete logarithm** of 5.

With a prime of 600 digits the list is longer than the number of atoms in the universe. No quick method is known. So $x\mapsto g^x\bmod p$ is believed to be one-way.

**Order.** The powers of 3 modulo 7 repeat after 6 steps, so exponents behave like a clock with 6 hours. In general you calculate with exponents mod $p-1$. The group formed by these numbers has $p-1$ members, and this number is called its **order**.

Let $p$ be a large prime and $g$ a generator of $\Z_p^*$. Write $M=p-1$ for the order of the group. The function $f(x)=g^x\bmod p$ is believed to be one-way for well-chosen $p$. Inverting it is the **discrete logarithm problem**, DLP.

Some bits of $x$ leak anyway. The lowest bit is easy to read.

::: remember Euler's criterion
$y=g^x$ has an even $x$ exactly when $y^{(p-1)/2}\equiv 1\pmod p$. If $x$ is odd, the result is $-1$.
:::

If $x=2k$, then $y^{(p-1)/2}=g^{k(p-1)}=1$. If $x$ is odd the result is $g^{(p-1)/2}$, which is not 1 but squares to 1, so it is $-1$. An element with even $x$ is called a **square** or **quadratic residue**, and its two square roots mod $p$ can be computed efficiently. They are $g^{x/2}$ and $g^{x/2+M/2}$.

::: q PS1.7 | Primes that are bad for discrete logs | explain | medium
The group $\F_p^*$ has order $p-1$. Explain which primes $p$ are unsuitable for discrete-log cryptography because of the Pohlig–Hellman attack. Characterise the factorisation of $p-1$ that makes the discrete log easy.
== ask
A method called Pohlig–Hellman finds discrete logs quickly for certain primes $p$. Explain how it works, and describe which primes should therefore be avoided. It all depends on how $p-1$ splits into prime factors.
== use
Raising $y=g^x$ to the power $(p-1)/q$ gives an element that depends only on $x\bmod q$. Then combine with the Chinese remainder theorem.
== idea
Suppose a number $x$ below 1000 is hidden from you. You can ask for its digits one at a time, starting from the last one. Each time you search among 10 values instead of 1000. Breaking one big search into small ones makes it easy.

Pohlig–Hellman does the same. If $p-1=2\cdot3\cdot5\cdot7=210$, the exponent $x$ is a position on a clock with 210 hours. The method finds the remainder of $x$ mod 2, mod 3, mod 5 and mod 7 separately, with at most 7 tries each. The **Chinese remainder theorem** then joins the four remainders into $x$ mod 210. (It is proved in [[Q2.4]]. For now, trust that the remainders fix the number.)

How can you see only the remainder mod 5? Raise $y=g^x$ to the power $\frac{210}5=42$. Then $y^{42}=(g^{42})^x$, and the element $g^{42}$ comes back to 1 after only 5 steps. So the result depends only on $x$ mod 5, and there are just 5 cases to compare.

The total work is decided by the **largest** prime factor of $p-1$. If all the factors are small, $p$ is a bad choice. If one of them is enormous, the search for that part is hopeless, and $p$ passes this test.

The best is a prime of the form $p=2q+1$ with $q$ also prime. It is called a safe prime.
== write
- Write $p-1=q_1^{e_1}\cdots q_k^{e_k}$ with distinct primes $q_i$. Given $y=g^x$, we want $x\bmod(p-1)$.
- **Work on one prime $q$ with exponent $e$.** Raise both sides to the power $(p-1)/q$. This gives $y^{(p-1)/q}=\left(g^{(p-1)/q}\right)^{x}$.
- The element $g^{(p-1)/q}$ has order $q$, so the right side depends only on $x\bmod q$. Search the $q$ possibilities. Baby-step giant-step needs only about $\sqrt q$ steps.
- **Get $x\bmod q^e$ one digit at a time.** Write $x=x_0+x_1q+\dots+x_{e-1}q^{e-1}$ modulo $q^e$. After finding $x_0$, replace $y$ by $yg^{-x_0}$, raise it to the power $(p-1)/q^2$ and find $x_1$ in the same way. Continue.
- **Combine.** The Chinese remainder theorem joins the values $x\bmod q_i^{e_i}$ into $x\bmod(p-1)$.
- **Cost.** About $\sum_i e_i(\log p+\sqrt{q_i})$ group operations. The largest prime factor of $p-1$ decides it.
- **Unsuitable primes.** Those where $p-1$ is **smooth**, meaning all its prime factors are small (at most polynomial in $\log p$). Then the cost is polynomial. An extreme case is $p=2^r+1$, such as 65537.
- **Suitable primes.** $p-1$ must have at least one large prime factor, of 256 bits or more. The best choice is a **safe prime** $p=2q+1$ with $q$ prime. Then work in the subgroup of order $q$.
== note
A large prime factor is necessary but not enough. The prime $p$ itself must also be large (2048 bits or more), because index calculus attacks do not depend on the factorisation of $p-1$.
:::

::: q PS1.3 | Hard-core bits of the discrete log | reduce | hard
$f(x)=g^x\bmod p$ and $p-1=s\cdot 2^r$ with $s$ odd. Prove these are hard-core predicates for DLP. (a) The msb of $x$. (b) The $(r+1)$-th least significant bit, which says whether $x\bmod 2^{r+1}\ge 2^r$. Using either one, design a provably secure PRG assuming DLP is hard in $\Z_p^*$.
== ask
Everybody can compute $g^x$. The claim is that one particular yes/no fact about $x$ stays hidden, as hard to find as the whole of $x$. In (a) the fact is "is $x$ in the upper half of its range?", called the **msb** or most significant bit. In (b) it is a certain bit near the low end. Then use such a hidden bit to make random-looking strings.

Here $x\in\{0,\dots,M-1\}$ with $M=p-1$, and $\mathrm{msb}(x)=1$ when $x\ge M/2$.
== use
Peel bits off $x$ from the bottom by halving the exponent. Each halving step has one unknown, and the predicate settles it. If the predictor is only slightly better than chance, ask it many times about randomly shifted copies and take a majority vote.
== idea
This is the longest proof in Problem Set 1, so first see the story.

**The claim to prove.** Suppose a friend can look at $g^x$ and tell you whether $x$ is in the upper half. Then you can find the whole of $x$ by asking him again and again. Since finding $x$ is believed to be impossible, such a friend cannot exist.

**How we find $x$.** We read $x$ in binary from the last bit, as if dividing by 2 repeatedly.

1. The last bit of $x$ (odd or even) is easy to find with Euler's criterion, which is in the box just above this question.
2. If it is 1, divide by $g$ to make the exponent even.
3. Take a square root, which halves the exponent. Now repeat from step 1.

There is one problem in step 3. A square has **two** square roots. Their exponents are $u$ and $u+\frac M2$, so one lies in the lower half and one in the upper half. We need the lower one, and this is exactly what the friend can tell us.

**If the friend is right only 51% of the time**, ask him many times and take the majority, as in a poll. But asking the same question gives the same wrong answer, so we ask about an exponent that is shifted by a random amount $t$. Since we know $t$, we can correct the answer afterwards. This is the purpose of the part with $\delta$ and $t$.

**(b)** is the same story with a different bit. Here the friend tells us directly whether a certain number $k$ is odd or even. Halving gives no confusion, since the group that is left has an odd size.

**The generator.** Start with a random $x_0$. Output its hidden bit. Replace $x_0$ by $x_1=g^{x_0}$, output the hidden bit of $x_1$, and continue. Each bit is unpredictable for somebody who sees only the later values. So you get a long random-looking string out of one short start value.
== write
**(a) The msb**

- Suppose $\adv(g^z)$ outputs $\mathrm{msb}(z)$ with probability at least $\frac12+\varepsilon$ over uniform $z$, with $\varepsilon\ge 1/\mathrm{poly}(n)$. We compute discrete logs.
- **Start small.** Assume first that $x<\delta M$ with $\delta=\varepsilon/4$.
? We can arrange this. Try all $j\in\{0,\dots,\lceil 1/\delta\rceil\}$ and replace $y$ by $y\cdot g^{-\lfloor j\delta M\rfloor}$. For one $j$ the new exponent is below $\delta M$.
? There are only polynomially many $j$. At the end we check the answer by computing $g^x$, so wrong guesses are discarded.
- **Halving step.** Read the lowest bit $\beta$ of $x$ with Euler's criterion, and set $y\leftarrow y\cdot g^{-\beta}$. The exponent is now even.
- Compute the two square roots of $y$. They are $g^u$ and $g^{u+M/2}$ where $u=\lfloor x/2\rfloor<\delta M$. We need to know which one is $g^u$.
- **Use the predictor.** For one root $R=g^v$, pick a uniform $t$ and run $\adv(R\cdot g^t)$. Compare its answer with $\mathrm{msb}(t)$.
- If $v=u$, then $\mathrm{msb}(v+t)=\mathrm{msb}(t)$ except with probability at most $2\delta$. If $v=u+M/2$, then $\mathrm{msb}(v+t)\ne\mathrm{msb}(t)$ except with probability at most $2\delta$.
? Adding a small $u$ changes the msb only when $t$ is within $u$ below $M/2$ or $M$. That has probability at most $2u/M\le 2\delta$.
? Adding $M/2$ always flips the msb, because it moves the point to the other half of the circle.
- So the answer agrees with $\mathrm{msb}(t)$ with probability at least $\frac12+\frac\varepsilon2$ for the right root, and at most $\frac12-\frac\varepsilon2$ for the wrong one.
? $v+t$ is uniform, so $\adv$ is right with probability $\frac12+\varepsilon$. Subtract $2\delta=\varepsilon/2$ for the rare bad $t$.
- Repeat with $O(n/\varepsilon^2)$ independent values of $t$ and take the majority. By the Chernoff bound the decision is wrong with probability $2^{-\Omega(n)}$.
- Keep $g^u$ and repeat the halving step. After $\log_2 M$ steps the exponent is 0, and the recorded bits $\beta$ spell out $x$ from the lowest bit up.
- So DLP is solved in polynomial time, which contradicts the assumption. The msb is hard-core.

**(b) Bit $r+1$**

- **The low $r$ bits are easy.** They are $x\bmod 2^r$, and Pohlig–Hellman on the factor $2^r$ finds them. Divide them out, so that $x=2^rk$ with $0\le k<s$.
- Now bit $r+1$ of $x$ is the lowest bit of $k$. Let $h=g^{2^r}$, which has odd order $s$. Then $y=h^k$.
- **Halving step.** Suppose we know $\beta=k\bmod 2$. Compute $\left(y\cdot h^{-\beta}\right)^{(s+1)/2}=h^{(k-\beta)/2}$. This is $h^{\lfloor k/2\rfloor}$.
? $k-\beta$ is even, say $2k'$. Then $h^{2k'(s+1)/2}=h^{k'(s+1)}=h^{k'}$, because $h^s=1$.
? There is no choice between two roots here, because $s$ is odd. What we need from the predictor is $\beta$ itself.
- **Finding $\beta$ with a weak predictor.** As in (a), assume $k<\delta s$. Pick a uniform $t\in\{0,\dots,M-1\}$ and write $t=2^rt'+t_0$ with $t_0<2^r$. Run $\adv(y\cdot g^t)$.
- The exponent is $2^r(k+t')+t_0$. If $k+t'<s$, then its bit $r+1$ is $(k+t')\bmod 2=\beta\oplus(t'\bmod 2)$. So XOR the answer with the lowest bit of $t'$ to get a vote for $\beta$.
- $k+t'\ge s$ happens with probability at most $\delta$. So each vote is right with probability at least $\frac12+\varepsilon-\delta$, and a majority of polynomially many votes gives $\beta$.
- Repeat $\log_2 s$ times to get every bit of $k$, hence $x$. So this bit is hard-core as well.

**The PRG (Blum–Micali)**

- Let $f(x)=g^x\bmod p$ on $\{1,\dots,p-1\}$, which is a one-way **permutation**, and let $b$ be one of the two bits above.
- Seed $x_0$ uniform. For $i=1,\dots,\ell$ output the bit $b(x_{i-1})$ and set $x_i=f(x_{i-1})$. Here $\ell$ is any polynomial larger than the seed length.
- **Security.** Read the output bits in reverse order. Predicting $b(x_{i-1})$ from the later bits $b(x_i),b(x_{i+1}),\dots$ is no easier than predicting it from $x_i=f(x_{i-1})$, since all the later bits can be computed from $x_i$.
- That contradicts $b$ being hard-core. A string in which no bit can be predicted from the bits before it is pseudorandom (Yao's theorem). Reversing the order does not affect this.
== note
**If time is short**, give the version with a perfect predictor. For the msb it has no voting. $\mathrm{msb}$ of $2^ix\bmod M$ is binary digit $i+1$ of the fraction $x/M$, so calling the predictor on $y, y^2, y^4, y^8,\dots$ prints $x/M$ in binary. That shows the bit is hard to compute exactly. The voting argument is what makes it hard-core.
:::

## 1.6 Pseudorandom generators {#prg 85}

### In simple words

The one-time pad needs a random key as long as the message. For a 2 GB film you would need a 2 GB key, which is of no use in real life. We would like to take a short random key and stretch it into a long string that **looks** random.

That is a **pseudorandom generator**, or PRG. "Pseudo" means false. The output is not truly random, but no fast program can tell the difference. The short random input is called the **seed**.

How do you test whether something looks random? Give a program $D$ either a generator output or a truly random string, and let its output be "generator" or "random". If it cannot do noticeably better than a coin toss, the generator passes. $D$ is called a **distinguisher**.

Compare this with perfect secrecy. A PRG can never be perfect. There are few seeds and many strings, so most strings never come out. A program with unlimited time could try all seeds and catch it. We are safe only because $2^n$ seeds are too many to try.

**For "is it always a PRG?" questions**, check two things. Does $G$ still receive a truly random seed? Does the final output show any pattern?

A **pseudorandom generator** stretches a short random seed into a longer string that looks random to every efficient test.

::: def PRG
A polynomial-time $G:\bits^n\to\bits^{\ell(n)}$ with $\ell(n)>n$ is a **PRG** if for every PPT distinguisher $D$,

$$\left|\Pr[D(G(s))=1]-\Pr[D(y)=1]\right|\le\negl(n)$$

where $s$ is uniform in $\bits^n$ and $y$ is uniform in $\bits^{\ell(n)}$.
:::

::: reading
$D$ is any test that outputs 1 for "looks real" and 0 otherwise. In the formula you compare how often the output is 1 for a generator string and for a truly random one. If the two are nearly equal for every efficient test, then no efficient test can separate them.

$G$ has only $2^n$ possible outputs out of $2^{\ell(n)}$ strings. So its output is far from uniform. It only *looks* uniform to programs that are too slow to check all seeds.
:::

::: q PS1.2 | Perfect PRGs do not exist | count | medium
Give a definition for a *perfect* pseudorandom generator $G:\bits^n\to\bits^{n+1}$ and prove that perfect PRGs do not exist.
== ask
A normal PRG only has to fool *fast* programs. Define a "perfect" one that fools even a program with unlimited time, and prove that it cannot exist.
== use
$G$ has $2^n$ seeds, so it can reach at most half of the $2^{n+1}$ strings.
== idea
Take $n=2$. The generator turns 2 bits into 3 bits. There are 4 seeds, so there are at most 4 different outputs. But there are 8 strings of 3 bits. So at least half of the strings can **never** come out.

A program with unlimited time makes a list of all the outputs by trying each seed. When it is shown a string, it checks the list.

- If the string came from the generator, it is on the list for sure. The chance is 1.
- If the string is truly random, it is on the list with chance at most $\frac48=\frac12$.

1 and $\frac12$ are very different, so the program can tell the two cases apart. The same counting works for every $n$, since $2^n$ is always half of $2^{n+1}$.
== write
- **Definition.** $G$ is a perfect PRG if for **every** distinguisher $D$, with no limit on its running time, $\Pr[D(G(s))=1]=\Pr[D(y)=1]$, where $s\in\bits^n$ and $y\in\bits^{n+1}$ are uniform.
- Equivalently, $G(s)$ is exactly uniform on $\bits^{n+1}$.
- **Claim.** No $G$ satisfies this. Let $S=\{G(s):s\in\bits^n\}$ be the set of possible outputs. It has at most $2^n$ elements.
- Let $D(y)=1$ if $y\in S$, and 0 otherwise. It may try all $2^n$ seeds, since time is unlimited.
- $\Pr[D(G(s))=1]=1$, because every output of $G$ is in $S$.
- $\Pr[D(y)=1]=|S|/2^{n+1}\le 2^n/2^{n+1}=\frac12$.
- The difference is at least $\frac12$, so $G$ is not perfect. Even allowing a negligible difference would not help.
:::

::: q PS1.9 | PRG or not? | counter | medium
$G:\bits^{2n}\to\bits^{2n+1}$ is a PRG. Prove or disprove that $G'$ is always a PRG. (a) $G'(x)=G(\pi(x))$ for a polynomial-time bijection $\pi$, whose inverse may be hard to compute. (b) $G'(x\cat y)=G(x\cat(x\oplus y))$. (c) $G'(x\cat y)=G(x\cat 0^n)\oplus G(0^n\cat y)$. (d) $G'(x\cat y)=G(x\cat y)\oplus(x\cat 0^{n+1})$.
== ask
You have a good generator $G$. Four people change it a little. For each change, will the new one be good for **every** good $G$? If not, invent one good $G$ where the change spoils everything.
== use
Is the seed that reaches $G$ still uniform? In (a) and (b) it is. In (c) it is always a special seed, and a PRG is allowed to behave badly on special seeds. In (d) the seed itself is mixed into the output.
== idea
**(a) and (b) are fine.** They only rearrange the seed before using it. Shuffle a fair pack of cards in any fixed way, and it is still a fair pack. In the same way, a random seed that goes through a one-to-one map is still a random seed. So $G$ receives what it expects. In (b) the map is "keep $x$, and XOR $x$ onto $y$". You can undo it by doing it again, so it is one-to-one.

**(c) can fail.** Here $G$ never gets a random seed. It always gets a seed with one half full of zeros. Suppose $G$ has a fault and prints all zeros for such seeds. $G$ is still good, because a random seed almost never has a half full of zeros. But the new generator hits that fault every single time, and its output is always zero.

**(d) can fail.** A generator is allowed to copy part of its seed to the output, since that part is random anyway. So take $G(x\cat y)=x\cat G_0(y)$. Now the change XORs $x$ onto the front, $x\oplus x=0$, and the output starts with $n$ zeros. Anybody can see that.

For (c) and (d), remember to show both things. Your strange $G$ is still a PRG, **and** the new one is not.
== write
**(a) PRG**

- A bijection sends a uniform input to a uniform output. So if $x$ is uniform, $\pi(x)$ is uniform.
- So $G'(x)=G(\pi(x))$ has exactly the same distribution as $G(x)$. Any distinguisher has the same advantage against both.
- $G'$ is computable in polynomial time since $\pi$ and $G$ are. The inverse of $\pi$ is never used.

**(b) PRG**

- The map $x\cat y\mapsto x\cat(x\oplus y)$ is a polynomial-time bijection. It is its own inverse, since $x\oplus(x\oplus y)=y$.
- So this is a case of (a).

**(c) Not necessarily**

- Let $G_0$ be any PRG of this size. Define $G(x\cat y)=0^{2n+1}$ if $x=0^n$ or $y=0^n$, and $G(x\cat y)=G_0(x\cat y)$ otherwise.
- **$G$ is a PRG.** A uniform seed hits the special case with probability at most $2\cdot 2^{-n}$. So any advantage against $G$ is at most the advantage against $G_0$ plus $2^{1-n}$.
- But $G'(x\cat y)=0^{2n+1}\oplus 0^{2n+1}=0^{2n+1}$ for every seed. Both calls hit the special case.
- The test "is it all zeros?" has advantage $1-2^{-(2n+1)}$. So $G'$ is not a PRG.

**(d) Not necessarily**

- Let $G_0:\bits^n\to\bits^{n+1}$ be a PRG. Define $G(x\cat y)=x\cat G_0(y)$.
- **$G$ is a PRG.** $x$ is uniform and independent of $G_0(y)$. A distinguisher for $G$ gives one for $G_0$ by putting a random $x$ in front.
- But $G'(x\cat y)=(x\cat G_0(y))\oplus(x\cat 0^{n+1})=0^n\cat G_0(y)$.
- The test "are the first $n$ bits zero?" has advantage $1-2^{-n}$. So $G'$ is not a PRG.
:::

::: q PS1.16 | Building one primitive from another | explain | hard
Give complete details of how to construct $Y$ from $X$. (a) $X$ = one-way permutation, $Y$ = PRG. (b) $X$ = PRG, $Y$ = one-way function. (c) $X$ = PRG, $Y$ = pseudorandom function.
== ask
Three building jobs. (a) Make a generator from a one-way permutation, which is a one-way function that only shuffles the $n$-bit strings. (b) Make a one-way function from a generator. (c) Make a pseudorandom *function* from a generator. A pseudorandom function is like a huge table of random-looking values that you can look up with a short key. It is explained in [[1.7]].
== use
(a) Output $f(x)$ together with a hard-core bit. (b) The generator itself, if it stretches enough. (c) A binary tree where the input bits choose left or right at each level (Goldreich, Goldwasser and Micali, called GGM).
== idea
**(a)** Feed in a random $x$. Since $f$ only shuffles, $f(x)$ is a random string too, so those $n$ bits are already perfect. We need just one extra bit. Use the hard-core bit $b(x)$, which nobody can guess from $f(x)$. A bit that nobody can guess is as good as a coin toss. So $G(x)=f(x)\cat b(x)$ stretches by one bit. To get more bits, repeat.

**(b)** A generator is already a one-way function, if it stretches enough. Suppose someone could find the seed from the output. Then he could also tell generator outputs from random strings. He would try to find a seed. If he finds one that fits, it was the generator. A random string of $2n$ bits almost never has a seed, since there are only $2^n$ seeds for $2^{2n}$ strings.

**(c)** Use a generator that doubles the length, and draw a family tree. The key $k$ is at the top. Apply $G$ to it and cut the result into two halves, the left child and the right child. Do the same for each child, and so on for $n$ levels.

The input $x$ is the set of directions, where 0 is left and 1 is right. For $x=011$ you go left, right, right. The label you land on is $F_k(x)$. The tree has $2^n$ leaves, more than anyone can store, but you compute only the $n$ labels on your path.

In the proof we replace the labels by truly random strings, one level after another from the top. Nobody notices any single replacement, because $G$ is a good generator. This is the **hybrid argument** from [[B.6]].
== write
**(a) One-way permutation to PRG**

- Let $f$ be a one-way permutation on $\bits^n$. By Goldreich–Levin, $f'(x,r)=f(x)\cat r$ is a one-way permutation on $2n$ bits with hard-core bit $\langle x,r\rangle$. So assume $f$ has a hard-core bit $b$.
- Define $G(x)=f(x)\cat b(x)$. It stretches $n$ bits to $n+1$.
- **Proof.** $f(x)$ is uniform, because $f$ is a bijection. So the only thing that could look non-random is the last bit.
- Suppose $D$ tells $f(x)\cat b(x)$ from $f(x)\cat u$, with $u$ a random bit, with advantage $\varepsilon$. Then we predict $b(x)$ from $f(x)$. Pick a random $u$ and run $D(f(x)\cat u)$. If $D$ says "real", guess $u$. Otherwise guess $1-u$.
- This guess is right with probability $\frac12+\varepsilon$, so $\varepsilon$ is negligible because $b$ is hard-core.
? Write $p_1$ for the chance that $D$ says "real" when $u=b(x)$, and $p_0$ when $u\ne b(x)$. The guess is right with probability $\frac12p_1+\frac12(1-p_0)$.
? $D$'s advantage is $p_1-\frac12(p_1+p_0)=\frac12(p_1-p_0)=\varepsilon$. So the guess is right with probability $\frac12+\varepsilon$.
- **More stretch.** Set $x_0=x$. For $i=1,\dots,\ell$ output $b(x_{i-1})$ and set $x_i=f(x_{i-1})$. At the end also output $x_\ell$. A hybrid argument over the $\ell$ steps gives a loss of at most $\ell\varepsilon$.

**(b) PRG to one-way function**

- Stretch the PRG as in (a) until $G:\bits^n\to\bits^{2n}$. The same iteration works with any one-bit stretch. Define $f(x)=G(x)$.
- **Proof.** Suppose $\adv$ inverts $f$ with probability $\varepsilon$. Build $D(y)$, which runs $x'=\adv(y)$ and outputs 1 if $G(x')=y$.
- If $y=G(x)$, $D$ outputs 1 with probability $\varepsilon$.
- If $y$ is uniform in $\bits^{2n}$, it has a preimage at all with probability at most $2^n/2^{2n}=2^{-n}$. So $D$ outputs 1 with probability at most $2^{-n}$.
- The advantage is at least $\varepsilon-2^{-n}$. It must be negligible, so $\varepsilon$ is negligible.

**(c) PRG to PRF (GGM tree)**

- Take $G:\bits^n\to\bits^{2n}$ and write $G(s)=G_0(s)\cat G_1(s)$, the left and right halves.
- For a key $k\in\bits^n$ and input $x=x_1\dots x_n$, define $F_k(x)=G_{x_n}(\cdots G_{x_2}(G_{x_1}(k))\cdots)$.
? Picture a binary tree of depth $n$ with $k$ at the root. Each node with label $s$ has children $G_0(s)$ and $G_1(s)$. The input bits say left or right, and the leaf you reach is the output.
? Computing one output takes $n$ calls to $G$, although the tree has $2^n$ leaves.
- **Proof.** Let hybrid $H_i$ be the tree in which all labels at depth $i$ are independent uniform strings, and lower labels are computed with $G$. $H_0$ is $F_k$, and $H_n$ is a truly random function.
- $H_{i-1}$ and $H_i$ differ only in whether pairs at depth $i$ are $G(s)$ for a uniform $s$, or uniform. An adversary with $q$ queries touches at most $q$ such pairs.
- Replace those pairs one at a time. Each replacement costs at most the PRG advantage $\varepsilon$. The total is at most $nq\varepsilon$, which is negligible.
:::

## 1.7 Pseudorandom functions {#prf 75}

### In simple words

Imagine a telephone directory that has one entry for every possible $n$-bit string. Each entry was filled in by tossing coins. If Alice and Bob both had a copy, they could take fresh pads from it for years. Unfortunately, for $n=128$ nobody could ever print such a book.

A **pseudorandom function**, or PRF, gives them nearly the same thing without any printing. The two of them share only a short key $k$. Whenever they need entry number $x$ they compute it as $F_k(x)$. To somebody who does not have the key, the entries look as if they came from coin tosses.

**The game.** Imagine the attacker in front of a closed box, inside which there is either $F_k$ or a truly random book. He can type in any $x$ and see the answer, as often as he likes. In the end he has to say which of the two it was.

**How to attack.** Different entries of a truly random book have nothing to do with each other. So if you can find two or three inputs whose answers are always related in some way, even if it is only that two of them are always equal, you have caught the PRF.

**How to prove safety.** Put the random book in place of the PRF, and then check that every new question really reads a **new** entry.

A PRG gives one long string. A **pseudorandom function** (PRF) gives a whole table of random-looking values, indexed by $x$, from one short key.

::: game The PRF game
C: Flips a coin $b$. If $b=0$, picks a key $k$ and uses $\mathcal O=F_k$. If $b=1$, uses $\mathcal O=$ a truly random function $R$.
A> a query $x$ of its choice
C> $\mathcal O(x)$
... repeated as often as the adversary likes
A> $b'$
W: $F$ is a PRF if every PPT adversary has $\vert\Pr[b'=b]-\frac12\vert$ negligible.
:::

::: reading
A **truly random function** $R$ is a table in which every entry was filled with an independent uniform string. Asking the same $x$ twice gives the same answer. Asking a new $x$ gives a fresh random value.

To break a PRF, find a relation between outputs that always holds for $F_k$ and almost never holds for a random table.
:::

A **pseudorandom permutation** (PRP), also called a block cipher, is a PRF where each $F_k$ is a bijection that can be inverted with the key. AES is the usual example. It is **strong** if it still looks random when the adversary may also query the inverse.

::: q PS1.19 | XOR of two PRF values | attack | easy
$F:\bits^n\times\bits^n\to\bits^n$ is a PRF and $G(k,(x,y))=F(k,x)\oplus F(k,y)$. Prove that $G$ is not a PRF.
== ask
Somebody builds a function with two inputs $x$ and $y$ from a good PRF, by looking up both and XORing the two answers. Show that this one does not look random.
== use
What is $G$ when $x=y$?
== idea
What if you type in the same thing twice, $x=y$? The box looks up $F(k,x)$ two times, and XORs a value with itself. The answer is 000...0, whatever the key is.

A truly random book would give all zeros with a chance of only $\frac1{2^n}$.

So ask one question with $x=y$. If you see all zeros, say "this is the construction". You are right practically every time.

In the answer sheet, write the question you ask and what happens in each of the two cases. Then give the difference between the two chances.
== write
- The adversary asks one query, $(0^n,0^n)$, and receives $z$. It says "real" if $z=0^n$.
- If the oracle is $G$, then $z=F(k,0^n)\oplus F(k,0^n)=0^n$ always.
- If the oracle is a random function, $z$ is uniform, so $z=0^n$ with probability $2^{-n}$.
- The advantage is $1-2^{-n}$, up to the constant factor in the definition. This is not negligible, so $G$ is not a PRF.
== note
Forbidding $x=y$ does not repair it. $G(k,(x,y))=G(k,(y,x))$ is a second relation.
:::

::: q PS1.21 | XOR with the input | reduce | medium
$F:\bits^n\times\bits^n\to\bits^n$ is a PRF. Prove that $H(k,x)=F(k,x)\oplus x$ is also a PRF.
== ask
$H$ looks up $F(k,x)$ and then XORs the input $x$ onto the answer. Everybody knows $x$. Show that $H$ still looks random whenever $F$ does.
== use
This is the easiest reduction in the set, so use it to practise the four parts. $\red$ can add the $\oplus x$ itself.
== idea
Suppose the box gives you $H(k,x)$ for an $x$ that you typed in yourself. You can XOR $x$ back off and get $F(k,x)$. So having a box for $H$ is the same as having a box for $F$. If you could catch $H$, you could catch $F$.

That sentence is the whole reduction. Now see how it is written formally, since this is the easiest one and others copy it.

1. **Suppose** an attacker $\adv$ can catch $H$.
2. **Build** a new attacker $\red$ who wants to catch $F$. He has a box that contains $F$ or a random book. He keeps $\adv$ as a helper.
3. **Translate.** When $\adv$ asks for $x$, $\red$ types $x$ into his own box. He XORs $x$ onto the answer before passing it on.
4. **Check both cases.** If the box has $F$, the helper sees exactly $H$. If the box has a random book, the helper sees random entries with a fixed string XORed on. These are still random.
5. So $\red$ is right exactly when $\adv$ is right. But nobody can catch $F$, so nobody can catch $H$.
== write
- **Setup.** Suppose $\adv$ breaks $H$ with advantage $\varepsilon$. Build $\red$ that breaks $F$. $\red$ has an oracle $\mathcal O$ that is either $F_k$ or a random function $R$.
- **Simulation.** $\red$ runs $\adv$. When $\adv$ asks $x$, $\red$ asks $\mathcal O(x)$ and returns $\mathcal O(x)\oplus x$. $\red$ outputs whatever $\adv$ outputs.
- **View, real case.** If $\mathcal O=F_k$, $\adv$ sees $F_k(x)\oplus x=H_k(x)$. This is exactly the real game for $H$.
- **View, random case.** If $\mathcal O=R$, $\adv$ sees $R'(x)=R(x)\oplus x$. This is also a truly random function.
? For each $x$, $R(x)$ is uniform and independent of the other entries. XORing the fixed string $x$ keeps it uniform and independent.
- **Probability.** $\red$ has the same advantage $\varepsilon$ against $F$. $F$ is a PRF, so $\varepsilon$ is negligible and $H$ is a PRF.
:::

::: q PS1.12 | Joining two PRF calls | counter | easy
$f:\bits^n\times\bits^n\to\bits^n$ is a PRF. Prove that each $f'$ is a PRF for all $f$, or that it is not. (a) $f'_k(x)=f_k(0\cat x)\cat f_k(1\cat x)$. (b) $f'_k(x)=f_k(0\cat x)\cat f_k(x\cat 1)$. Here $|x|=n-1$.
== ask
To get a longer output, look up two entries and write them one after the other. The two versions differ in which entries they look up. In one of them, the same entry gets read for two different questions. Find out which.
== use
In (a), the first bit keeps the two calls apart. In (b), look for $x\ne x'$ with $x\cat 1=0\cat x'$.
== idea
Work it out with tiny inputs, where $x$ has 2 bits and every lookup has 3.

In (a) the two lookups are $0x$ and $1x$, so for $x=01$ they read the entries 001 and 101. Because the first lookup always starts with 0 and the second always starts with 1, they can never read the same entry. Different values of $x$ lead to different entries as well. All the answers are therefore fresh, which is why the result looks random.

In (b) the lookups are $0x$ and $x1$. For $x=00$ they read 000 and **001**, and for $x=01$ they read **001** and 011. Since the entry 001 has been used in both, the second half of the first answer is equal to the first half of the second answer, something that would almost never happen in a truly random book.

When the inputs are longer, $x=00\dots0$ and $x'=00\dots01$ do the same job.
== write
**(a) PRF**

- Suppose $\adv$ breaks $f'$ with advantage $\varepsilon$. $\red$ has an oracle $\mathcal O$. On each query $x$ it returns $\mathcal O(0\cat x)\cat\mathcal O(1\cat x)$, and it outputs $\adv$'s answer.
- If $\mathcal O=f_k$, $\adv$ sees $f'_k$.
- If $\mathcal O$ is a random function, the inputs $0\cat x$ and $1\cat x$ are different from each other, and different for different $x$. So all the answers are independent uniform strings, and $\adv$ sees a random function with $2n$-bit outputs.
- So $\red$ has advantage $\varepsilon$, which must be negligible.

**(b) Not a PRF**

- Query $x=0^{n-1}$. The second half of the answer is $f_k(0^{n-1}\cat 1)$.
- Query $x'=0^{n-2}1$. The first half of the answer is $f_k(0\cat 0^{n-2}1)=f_k(0^{n-1}1)$.
- These are the same call, so the two halves are always equal.
- For a random function they are equal with probability $2^{-n}$. So the advantage is about 1. This works for every $f$.
:::

::: q PS1.28 | Four ways to take two inputs | counter | medium
$f_k$ is from a PRF family. Prove that $f'$ is a PRF, or give an attack. (a) $f_k(x)\oplus f_k(y)$. (b) $f_k(x\oplus y)$. (c) $f_{k\oplus x}(y)$. (d) $f_{f_k(x)}(y)$.
== ask
You have a PRF with one input and you want one with two inputs, $x$ and $y$. Here are four attempts. For each, find a pattern in the answers, or prove that there is none.
== use
(a) and (b) have inputs that collide. (c) needs a PRF with a useless key bit. (d) is a two-level version of the GGM tree.
== idea
**(a)** XOR the two lookups. Put $x=y$ and you get all zeros. Broken, as in [[PS1.19]].

**(b)** XOR the two inputs first, then do one lookup. The inputs (00, 00) and (11, 11) both give 00 after XOR. So both read the same entry and the answers are equal. Broken.

**(c)** XOR $x$ onto the **key**. The definition of a PRF covers one random key. It does not cover the case where somebody changes the key in a known way. So design a PRF in which the first bit of the key is not used. It is still a fine PRF. But now changing that key bit changes nothing, and two different $x$ give equal answers. Broken for this PRF.

**(d)** Look up $x$, and use the **answer** as the key for looking up $y$. For each $x$, the first lookup gives a fresh random-looking key. So each $x$ has its own private random book, and $y$ is looked up in that book. Every new pair gives a fresh value. Safe. The proof replaces first the outer function and then each of the private books by truly random ones.
== write
**(a) Not a PRF**

- $f'_k(x,x)=0^n$ for every $x$. One query tells it from random, as in [[PS1.19]].

**(b) Not a PRF**

- Query $(0^n,0^n)$ and $(1^n,1^n)$. Both give $f_k(0^n)$, so the answers are equal. For a random function they are equal with probability $2^{-n}$.

**(c) Not necessarily a PRF**

- Let $g$ be a PRF. Define $f_k(y)=g_{k_2\dots k_n}(y)$, which ignores the first key bit. It is still a PRF, because the rest of the key is uniform.
- Let $\Delta=10^{n-1}$. Then $f_{k\oplus\Delta}(y)=f_k(y)$ for every $y$.
- Query $(0^n,y)$ and $(\Delta,y)$. The answers are $f_k(y)$ and $f_{k\oplus\Delta}(y)$, which are always equal. For a random function this has probability $2^{-n}$.
? The PRF definition says nothing about using $f$ with two related keys. An adversary that can shift the key is stronger than the definition allows.

**(d) PRF**

- **Step 1.** Replace $f_k$ by a truly random function $R$. Now $f'(x,y)=f_{R(x)}(y)$. The adversary's advantage changes by at most $\varepsilon$, the PRF advantage.
- For each new $x$, the value $R(x)$ is a fresh uniform key. So we have one independent key $K_x$ for each $x$ that was queried, and $f'(x,y)=f_{K_x}(y)$.
- **Step 2.** At most $q$ different values of $x$ are queried. Replace $f_{K_x}$ by an independent random function, one $x$ at a time. Each step changes the advantage by at most $\varepsilon$.
- Now every new pair $(x,y)$ gets a fresh uniform value, which is a random function. The total advantage is at most $(q+1)\varepsilon$, which is negligible.
:::

## 1.8 Security against chosen messages {#cpa 140}

### In simple words

So far Eve only looked at a ciphertext. In real life she can often make you encrypt things of her choice. In the Second World War, the British laid mines at a known place so that German ships would report that place in code. They then had a ciphertext for a message they already knew.

The **CPA game** gives Eve this power. CPA stands for chosen-plaintext attack, and "plaintext" means an unencrypted message.

1. Eve may ask for the encryption of any messages she likes.
2. She then names two messages, $m_0$ and $m_1$. One of them is picked by a secret coin toss and encrypted.
3. She gets the result, may ask for more encryptions, and finally guesses which one it was.

If she cannot do noticeably better than 50%, the scheme is **CPA-secure**.

**Why randomness is needed.** Suppose the same message always gives the same ciphertext. Eve asks for the encryption of $m_0$, and compares. She always wins. So a good scheme must give a different ciphertext each time, even for the same message.

**The trick that works.** Use the huge random book from [[1.7]]. For each message pick a random entry number $r$ and use entry $F_k(r)$ as a one-time pad. Send $r$ along with the message, so that Bob can look up the same entry. The number $r$ need not be secret, because Eve does not have the book. The only danger is picking the same $r$ twice, and that hardly ever happens.

**Long messages** are cut into blocks of $n$ bits. A **mode of operation** is a rule for encrypting the blocks one after another. The **IV** (initialisation vector) is the random start value that takes the place of $r$.

In practice an attacker often sees encryptions of messages it knows or even picks. The **CPA** game (chosen-plaintext attack) allows this.

::: game The CPA game
C: Picks $k\leftarrow\Gen(1^n)$.
A> any message $m$
C> $\Enc_k(m)$
... repeated as often as the adversary likes, before and after the challenge
A> $m_0,\ m_1$ of equal length
C: Flips $b\in\bits$.
C> $c^*=\Enc_k(m_b)$
A> $b'$
W: The scheme is CPA-secure if every PPT adversary wins with probability at most $\frac12+\negl(n)$.
:::

::: warn Deterministic encryption always fails
If the same message always gives the same ciphertext, the adversary asks for $\Enc_k(m_0)$ itself and compares it with $c^*$. So a CPA-secure scheme must use fresh randomness for every message.
:::

**The standard scheme.** Pick a fresh uniform $r\in\bits^n$ and send $\langle r,\ F_k(r)\oplus m\rangle$. The receiver knows $k$, recomputes $F_k(r)$ and XORs it off. Its proof is Pattern 3 of [[B.6]], and it is the model for most proofs here.

::: exam $\langle r,F_k(r)\oplus m\rangle$ is CPA-secure
- Replace $F_k$ by a random function $R$. The winning probability changes by at most $\varepsilon_{\text{PRF}}$.
? Otherwise we could break the PRF. $\red$ plays the CPA challenger for $\adv$, using its own oracle to compute $\mathcal O(r)\oplus m$. It picks $b$ itself and outputs "real" if $\adv$ wins.
- Let $r^*$ be the value in the challenge and $r_1,\dots,r_q$ the values in the query answers. Let Repeat be the event that some $r_i=r^*$.
- $\Pr[\text{Repeat}]\le q/2^n$ by the union bound, since $r^*$ is uniform.
- If Repeat does not happen, $R(r^*)$ is a fresh uniform string that appears nowhere else. By the masking fact, $c^*$ is independent of $b$, so $\adv$ wins with probability exactly $\frac12$.
- Therefore $\Pr[\adv\text{ wins}]\le\frac12+\frac q{2^n}+\varepsilon_{\text{PRF}}$, which is $\frac12$ plus a negligible amount.
:::

**Modes of operation** encrypt long messages $m_1,m_2,\dots$ made of $n$-bit blocks. $IV$ is a fresh uniform $n$-bit string that is sent along.

| Mode | Encryption | Decryption |
|---|---|---|
| CBC | $c_0=IV$, $c_i=F_k(c_{i-1}\oplus m_i)$ | $m_i=F_k^{-1}(c_i)\oplus c_{i-1}$ |
| OFB | $z_0=IV$, $z_i=F_k(z_{i-1})$, $c_i=m_i\oplus z_i$ | $m_i=c_i\oplus z_i$ |
| CTR | $c_i=m_i\oplus F_k(IV+i)$ | $m_i=c_i\oplus F_k(IV+i)$ |

OFB and CTR produce a **key stream** and XOR it on. CBC chains each ciphertext block into the next one.

::: q PS1.17 | EAV-secure or CPA-secure? | counter | medium
$F$ is a length-preserving PRF and $G$ a PRG that stretches $n$ bits to $n+1$. The key $k\in\bits^n$ is uniform. For each scheme say whether it is EAV-secure and whether it is CPA-secure. (1) For $m\in\bits^{n+1}$, pick uniform $r$ and send $\langle r,G(r)\oplus m\rangle$. (2) For $m\in\bits^n$, send $m\oplus F_k(0^n)$. (3) For $m=m_1\cat m_2$, pick uniform $r$ and send $\langle r,\ m_1\oplus F_k(r),\ m_2\oplus F_k(r+1)\rangle$.
== ask
Three schemes. For each, answer two questions. Is it safe if Eve sees just one ciphertext (EAV)? Is it safe if she may also ask for encryptions of her own messages (CPA)?
== use
In (1), where is $k$? In (2), what happens if the same message is encrypted twice? (3) is counter mode with two blocks.
== idea
**(1)** The pad is $G(r)$, and $r$ is sent openly. The secret key is not used anywhere. Eve computes $G(r)$ herself and removes the pad. Unsafe in both cases. Whenever you see a scheme, first check that the key is really being used.

**(2)** The pad is always entry number 0, $F_k(0^n)$. With one message, that is a fine pad, so EAV is all right. But the same pad is used for every message. The same message always gives the same ciphertext, so Eve asks for $m_0$ beforehand and compares. CPA fails.

**(3)** Each message picks a random $r$ and uses entries $r$ and $r+1$ as pads for its two halves. These entries are fresh unless some other message picked a nearby number. An overlap needs the other number to be $r-1$, $r$ or $r+1$, so three bad values out of $2^n$. With $q$ messages the chance of trouble is at most $\frac{3q}{2^n}$, which is tiny. Safe in both cases.

CPA is the harder test. A scheme that passes CPA also passes EAV.
== write
**(1) Neither**

- The key $k$ is never used. Anyone who sees $\langle r,c\rangle$ computes $G(r)\oplus c=m$. So it is not EAV-secure, and therefore not CPA-secure.

**(2) EAV-secure but not CPA-secure**

- **EAV.** Replace $F_k$ by a random function $R$. Then $R(0^n)$ is one uniform string used once, which is a one-time pad. The adversary wins with probability $\frac12$, so in the real scheme with at most $\frac12+\varepsilon_{\text{PRF}}$.
- **Not CPA.** The scheme is deterministic. Ask for the encryption of $m_0$, then send $m_0\ne m_1$ as the challenge. If $c^*$ equals the earlier answer output 0, otherwise 1. This wins with probability 1.

**(3) Both**

- CPA security implies EAV security, so it is enough to prove CPA. Replace $F_k$ by a random function $R$, at a cost of $\varepsilon_{\text{PRF}}$.
- The challenge uses the inputs $r^*$ and $r^*+1$. Query $i$ uses $r_i$ and $r_i+1$.
- They overlap only if $r_i\in\{r^*-1,\ r^*,\ r^*+1\}$. This has probability $3/2^n$ for each query, so at most $3q/2^n$ in total.
- If nothing overlaps, $R(r^*)$ and $R(r^*+1)$ are fresh uniform strings. The challenge is a one-time pad, and $\adv$ wins with probability $\frac12$.
- So $\adv$ wins with probability at most $\frac12+\frac{3q}{2^n}+\varepsilon_{\text{PRF}}$.
:::

::: q PS1.23 | Encrypting a random pad | reduce | medium
$(\Gen,\Enc,\Dec)$ is CPA-secure. Build $(\Gen_1,\Enc_1,\Dec_1)$ with $\Gen_1=\Gen$. $\Enc_1(k,m)$ samples a uniform $r\in\bits^n$ and outputs $c_0=\Enc(k,r)$ and $c_1=r\oplus m$. (a) Fill in $\Dec_1$. (b) Prove that the new scheme is CPA-secure. (The same question is [[PS2.17]].)
== ask
Instead of encrypting the message itself, encrypt a random string $r$ with the old scheme. Send $r\oplus m$ next to it. Write down how to decrypt. Then prove that if the old scheme is CPA-secure, the new one is too.
== use
In the challenge, compare $\Enc(k,r)$ with $\Enc(k,r')$, where $r'$ has nothing to do with the pad. The original scheme says nobody can tell these apart. In the second case $c_1$ is a perfect one-time pad.
== idea
**Decryption.** Open the first part to get $r$. XOR it onto the second part, and $r$ cancels, which leaves $m$.

**Why it is safe.** $r\oplus m$ is a one-time pad, so it is perfect as long as Eve knows nothing about $r$. Her only information on $r$ is $\Enc(k,r)$, and the old scheme hides that.

**Turning this into a proof.** Think of two worlds.

- **Real world.** The first part encrypts $r$, the pad that was used.
- **Fake world.** The first part encrypts some other random string $r'$, which has nothing to do with the pad.

In the fake world the pad $r$ appears nowhere else, so the message is perfectly hidden. Eve wins exactly half the time.

Can she notice which world she is in? That would mean telling an encryption of $r$ from an encryption of $r'$. This is just the CPA game of the old scheme, which nobody can win. So she does not notice, and her chance in the real world is also about $\frac12$.

The calculation at the end puts this into numbers. $\red$ is in either world with chance $\frac12$. He is right with chance $p$ in the first and $\frac12$ in the second. The average is $\frac p2+\frac14$. This has to be about $\frac12$, so $p$ is about $\frac12$.
== write
**(a)**

- $\Dec_1(k,(c_0,c_1))=\Dec(k,c_0)\oplus c_1$. It is correct because $\Dec(k,c_0)=r$ and $r\oplus(r\oplus m)=m$.

**(b)**

- **Setup.** Suppose $\adv$ wins the CPA game for the new scheme with probability $p$. Build $\red$ for the CPA game of $(\Gen,\Enc,\Dec)$.
- **Queries.** When $\adv$ asks for an encryption of $m$, $\red$ picks a uniform $r$, gets $c_0=\Enc(k,r)$ from its own oracle, and returns $(c_0,r\oplus m)$. This is exactly $\Enc_1(k,m)$.
- **Challenge.** $\adv$ sends $m_0,m_1$. $\red$ picks uniform $r,r'\in\bits^n$ and sends **them** as its own challenge pair. It receives $c_0^*$, which encrypts $r$ or $r'$.
- $\red$ flips its own coin $b$ and gives $\adv$ the pair $(c_0^*,\ r\oplus m_b)$.
- **Output.** If $\adv$ guesses $b$ correctly, $\red$ says "$c_0^*$ encrypts $r$". Otherwise it says "$r'$".
- **If $c_0^*$ encrypts $r$**, $\adv$ sees a real challenge of the new scheme, so it wins with probability $p$.
- **If $c_0^*$ encrypts $r'$**, then $r$ is used only in $r\oplus m_b$. This is a one-time pad, so $\adv$ learns nothing about $b$ and wins with probability exactly $\frac12$.
- So $\Pr[\red\text{ wins}]=\frac12p+\frac12\cdot\frac12=\frac p2+\frac14$.
- The original scheme is CPA-secure, so $\frac p2+\frac14\le\frac12+\negl(n)$. This gives $p\le\frac12+2\,\negl(n)$.
:::

::: q PS1.15 | Leaking a polynomial of the message | attack | easy
$(\Gen,\Enc,\Dec)$ is CPA-secure with messages in a field $\F$. The new key is $(k',p)$, where $k'\leftarrow\Gen(1^n)$ and $p$ is a random degree-$d$ polynomial over $\F$. $\Enc_1(k,m)=\Enc(k',m)\cat p(m)$. In the CPA experiment, what is the minimum number of queries to the $\Enc$ oracle needed to break the scheme?
== ask
A good scheme is spoiled by adding one more thing to each ciphertext, the value $p(m)$ of a secret polynomial at the message. How few encryptions does Eve have to ask for before she can win the CPA game?
== use
You do not need to recover $p$, which would take $d+1$ points. Note that $p(m)$ is deterministic.
== idea
Many students start thinking about how to find the polynomial. A polynomial of degree $d$ needs $d+1$ points. But Eve does not have to find it. She only has to tell $m_0$ from $m_1$.

Notice that $p(m)$ has no randomness in it. The same message always gives the same value.

1. Eve asks for the encryption of $m_0$ and notes the value at the end, $p(m_0)$.
2. She sends $m_0$ and $m_1$ as the challenge.
3. If the value at the end is the same as before, she says $m_0$. Otherwise she says $m_1$.

She goes wrong only when $p(m_1)$ happens to equal $p(m_0)$, which is rare for a random polynomial. So **one** query is enough.

Could she win with none? Then she sees a single value of a random polynomial. Its constant term is a random number that is added on, like a pad, so one value alone tells nothing. So the minimum is exactly one.
== write
- **Answer: one query**, for $d\ge 1$.
- **One query is enough.** Pick $m_0\ne m_1$. Ask for the encryption of $m_0$, and read off $p(m_0)$ from the end.
- Send $m_0,m_1$ as the challenge. The answer ends in $p(m_b)$. Output 0 if it equals $p(m_0)$, and 1 otherwise.
- If $b=0$, the values are equal, so the adversary is always right.
- If $b=1$, it is wrong only if $p(m_1)=p(m_0)$. For a random $p$ this has probability at most $1/|\F|$.
? $p(m_1)-p(m_0)$ is $a_1(m_1-m_0)$ plus $a_2(m_1^2-m_0^2)$ and so on. If $d\ge 2$, the coefficient $a_1$ is uniform and multiplied by a nonzero number. So the sum is uniform and equals 0 with probability $1/|\F|$.
? If $d=1$, the sum is $a_1(m_1-m_0)$, which is 0 only when $a_1=0$.
- So it wins with probability at least $1-\frac1{2|\F|}\ge\frac34$, and the scheme is broken.
- **Zero queries are not enough.** Without a query, the adversary sees only $\Enc(k',m_b)\cat p(m_b)$. The constant term of $p$ is uniform, so $p(m_b)$ is uniform for either $b$ and carries no information.
- What is left is $\Enc(k',m_b)$, which is safe since the original scheme is CPA-secure.
== note
A common wrong answer is $d+1$. That many points would recover $p$, but winning the game does not need $p$.
:::

::: q PS1.13 | Randomised counter mode | reduce | hard
$F$ is a PRF with inputs $X=\{0,\dots,N-1\}$ and outputs $\bits^n$, where $N$ is super-polynomial. For a polynomially bounded $l\ge 1$ let $F'(k,x)$ be the list $F(k,x)$, $F(k,x+1)$, and so on up to $F(k,x+l-1)$, with inputs taken mod $N$. (a) Show $F'$ is a weakly secure PRF. (b) Prove that randomised counter mode is CPA-secure.
== ask
In counter mode you pick a random page $x$ in the random book and use the entries $x,x+1,\dots,x+l-1$ as pads for the $l$ blocks of your message. (a) Show that these runs of entries look random when the starting pages are random. (b) Use this to show that counter mode is CPA-secure.
== use
The only problem is two runs $x,\dots,x+l-1$ and $x',\dots,x'+l-1$ that overlap. Bound the chance of that.
== idea
The book has $N$ entries, and $N$ is enormous. ("Super-polynomial" means that it grows faster than any polynomial.) For each message you open the book at a random place and use $l$ entries in a row. As long as no entry is used twice, all the pads are fresh random strings, and everything is perfectly hidden.

So the whole question is how likely it is that two runs overlap.

- Take two runs of length 3, the first starting at 100. The second overlaps if it starts at 98, 99, 100, 101 or 102. That is $2\cdot3-1=5$ places. In general it is $2l-1$ places out of $N$.
- With $Q$ runs there are about $\frac{Q^2}2$ pairs of runs. Multiply the two, and the chance of any overlap is at most about $\frac{Q^2l}N$.

Since $N$ is huge, this is negligible. That is (a).

For (b), every ciphertext is the message XORed with such a run. By (a) we may pretend that each run is a fresh random string. Then the challenge is a one-time pad and Eve can only toss a coin.
== write
**(a)**

- Replace $F_k$ by a random function $R:X\to\bits^n$. This costs at most $\varepsilon_{\text{PRF}}$.
- The adversary sees $x_1,\dots,x_Q$, uniform and independent, with the runs $R(x_i),\dots,R(x_i+l-1)$.
- Two runs that start at $x_i$ and $x_j$ overlap only if $x_j-x_i\in\{-(l-1),\dots,l-1\}$. That is $2l-1$ values out of $N$.
- There are at most $Q^2/2$ pairs. So $\Pr[\text{any overlap}]\le\frac{Q^2}2\cdot\frac{2l-1}N\le\frac{Q^2l}N$.
- If there is no overlap, all the values $R(x_i+j)$ are at different inputs. They are independent and uniform. This is exactly what a random function from $X$ to $l$-block outputs gives at different points.
- So the advantage is at most $\varepsilon_{\text{PRF}}+\frac{Q^2l}N$. It is negligible because $Q$ and $l$ are polynomial and $N$ is super-polynomial.

**(b)**

- Randomised counter mode encrypts $m\in(\bits^n)^l$ by picking a uniform $x\in X$ and sending $(x,\ F'(k,x)\oplus m)$.
- In the CPA game with $q$ queries, every ciphertext, including the challenge, uses $F'$ at a random point. So the game involves $Q=q+1$ random points.
- By (a), replace every $F'(k,x_i)$ by an independent uniform string. The adversary's winning probability changes by at most $\varepsilon_{\text{PRF}}+\frac{(q+1)^2l}N$.
? If the change were bigger, we could break $F'$ as a weak PRF. Receive $Q$ pairs $(x_i,y_i)$, answer query $i$ with $(x_i,y_i\oplus m)$, and watch whether $\adv$ wins.
- Now the challenge is $m_b$ XORed with a uniform string that is used once. By the masking fact $\adv$ wins with probability exactly $\frac12$.
- So the winning probability is at most $\frac12+\varepsilon_{\text{PRF}}+\frac{(q+1)^2l}N$, and the scheme is CPA-secure.
== note
$F'$ is not a PRF in the usual sense if $l\ge 2$. If the adversary may choose the inputs, it asks $x$ and $x+1$ and sees the same block twice.
:::

::: q PS1.20 | Dropped blocks, and a bound for CTR | reduce | hard
(1) The ciphertext $c_1,c_2,c_3,\dots$ arrives as $c_1,c_3,\dots$ with $c_2$ lost. What is the effect in CBC, OFB and CTR mode? (2) In a variant of CTR a uniform $IV\in\bits^n$ is chosen and $c_i=m_i\oplus F_k(IV+i)$. Prove it is CPA-secure. What concrete bound do you get?
== ask
(1) A long message was cut into blocks and encrypted. On the way, the second block got lost, and Bob does not know. Which of the remaining blocks will he decrypt correctly in each of the three modes? (2) Prove that counter mode with a random start is CPA-secure, and give the actual number for Eve's chance.
== use
(1) Put the wrong blocks into the decryption formulas in the table above. (2) Bound the chance that the counters of the challenge overlap with those of any query.
== idea
**(1)** Look at what Bob needs to decrypt a block.

- **OFB and CTR.** Block number 3 needs pad number 3. Bob thinks that the third block is the second one, so he uses pad number 2. Every later block is also off by one. It is like filling an OMR sheet after skipping one question, where everything after that point is wrong. All remaining blocks become garbage.
- **CBC.** To decrypt a block, Bob needs only that block and **the one just before it**. Block 3 now has the wrong neighbour in front, so it becomes garbage. Block 4 has block 3 in front of it, as it should, so it comes out right. CBC repairs itself.

**(2)** This is [[PS1.13]] again, with the numbers written out. Two messages of $\ell$ blocks overlap when their starting points are less than $\ell$ apart. That is $2\ell-1$ bad places out of $2^n$. With $q$ other messages, the chance is at most $\frac{q(2\ell-1)}{2^n}$. If there is no overlap, Eve has exactly $\frac12$. So her total is $\frac12$, plus this chance, plus the tiny chance that she can catch the PRF.
== write
**(1)**

- **CBC.** Block 1 is correct. The receiver treats $c_3$ as block 2 and computes $F_k^{-1}(c_3)\oplus c_1$. Since $F_k^{-1}(c_3)=m_3\oplus c_2$, this is $m_3\oplus c_2\oplus c_1$, which is garbage.
- The next block is computed as $F_k^{-1}(c_4)\oplus c_3=m_4$, which is correct. So $m_2$ is lost, $m_3$ is garbled, and everything from $m_4$ on is right. CBC recovers by itself.
- **OFB.** The receiver XORs $c_3=m_3\oplus z_3$ with $z_2$ and gets $m_3\oplus z_3\oplus z_2$, which is garbage. The key stream is one block off from then on, so **every** later block is garbage.
- **CTR.** The same thing happens. The receiver uses $F_k(IV+2)$ for a block that was made with $F_k(IV+3)$, so all later blocks are garbage.

**(2)**

- Let each message have at most $\ell$ blocks, with $q$ encryption queries. Replace $F_k$ by a random function $R$, at a cost of $\varepsilon_{\text{PRF}}$.
- The challenge uses inputs $IV^*+1,\dots,IV^*+\ell$. Query $i$ uses $IV_i+1,\dots,IV_i+\ell$.
- They overlap only if $|IV^*-IV_i|<\ell$, which is $2\ell-1$ values out of $2^n$. By the union bound, $\Pr[\text{overlap}]\le\frac{q(2\ell-1)}{2^n}$.
- If there is no overlap, the values $R(IV^*+j)$ are used nowhere else. They are fresh uniform strings, so the challenge is a one-time pad and $\adv$ wins with probability $\frac12$.
- **Bound.** The result is
- $$\Pr[\adv\text{ wins}]\le\frac12+\frac{q(2\ell-1)}{2^n}+\varepsilon_{\text{PRF}}.$$
- This is $\frac12$ plus a negligible amount, so the variant is CPA-secure.
== note
With $n=128$, $q=2^{32}$ messages and $\ell=2^{32}$ blocks each, the middle term is about $2^{65}/2^{128}=2^{-63}$.
:::

::: q PS1.25 | CBC with a predictable IV | attack | easy
(a) In a stateful version of CBC, the sender adds 1 to the $IV$ for each new message instead of choosing it at random. Show this is not CPA-secure. (b) CBC is used with a block cipher with a 256-bit key and 128-bit blocks to encrypt a 1024-bit message. How long is the ciphertext?
== ask
CBC needs a random start value (IV) for each message. (a) A lazy programmer adds 1 to the last IV instead. Show how Eve uses this to win. (b) Work out the length of a ciphertext by counting blocks.
== use
(a) In CBC the first block is $F_k(IV\oplus m)$. If you know the next $IV$, you can choose $m$ so that $IV\oplus m$ takes a value you have seen before.
== idea
For (a), remember that the first block of CBC is $F_k(IV\oplus m)$. If the input to $F_k$ ever repeats, then the output repeats too. Normally Eve cannot arrange this, since she does not know the next IV. Here she can work it out by adding 1.

Let us try it with two bits. She asks for the encryption of $m=00$, and suppose that the IV was 01, so that she gets $c=F_k(01)$. The next IV will be 10, and she wants the input of $F_k$ to come out as 01 once more. For this she chooses $m_0=11$, because $10\oplus11=01$. If the challenge is equal to $c$ then the message was $m_0$. Otherwise it must have been $m_1$.

The general formula $m_0=IV\oplus IV'$ in the answer does the same thing for any length. $IV'$ cancels and the old input $IV$ is left.

For (b), the message has $1024\div128=8$ blocks, which become 8 blocks of ciphertext. The IV has to be sent along as one more block, so the total is $9\times128=1152$ bits. The 256-bit key length is in the question only to distract you.
== write
**(a)**

- Ask for the encryption of the one-block message $m=0^n$. The answer is $\langle IV,\ c\rangle$ with $c=F_k(IV\oplus 0^n)=F_k(IV)$.
- The challenge will use $IV'=IV+1$, which is now known.
- Set $m_0=IV\oplus IV'$, and let $m_1$ be any other block. Send them as the challenge.
- If $b=0$, the challenge block is $F_k(IV'\oplus IV\oplus IV')=F_k(IV)=c$.
- If $b=1$, it is $F_k(IV'\oplus m_1)$, which differs from $c$ because $F_k$ is a permutation and the input is different.
- Output 0 if the block equals $c$, and 1 otherwise. This wins with probability 1, so the scheme is not CPA-secure.

**(b)**

- $1024/128=8$ message blocks give 8 ciphertext blocks. The $IV$ adds one block.
- The length is $9\times 128=\mathbf{1152}$ **bits**. The key length does not matter.
== note
This assumes no padding, since the message already fills whole blocks. If the padding scheme always adds a block, as PKCS#7 does, the length is $10\times 128=1280$ bits. The attack in (a) is the idea behind the BEAST attack on old versions of TLS.
:::

::: remember For this page
- Perfect secrecy needs as many keys as messages. Count keys to prove it.
- One-way protects the whole input on average. It can still leak individual bits.
- PRG plus special seeds gives counterexamples. PRF plus repeated inputs gives attacks.
- CPA proofs have the same three terms, which are $\frac12$, the chance of a repeat, and the PRF advantage.
:::
