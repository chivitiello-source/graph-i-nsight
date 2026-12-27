window.APPR=Object.assign(window.APPR||{},{
grafi:`<h3>Definizioni</h3><p>Un grafo semplice è una coppia G = (V, E), con V insieme finito ed E insieme di coppie non ordinate {u, v} di vertici distinti. Si pone n = |V| (ordine) ed m = |E| (dimensione). N(v) è l’insieme dei vicini di v, deg(v) = |N(v)|; δ e Δ sono il grado minimo e massimo. Un <b>sottografo</b> usa parte dei vertici e degli archi; è <b>indotto</b> se conserva tutti gli archi tra i vertici scelti.</p>
<p>Una <b>passeggiata</b> è una successione di vertici consecutivamente adiacenti; è un <b>sentiero</b> se non ripete archi, un <b>cammino</b> se non ripete vertici. In questa guida «cammino» è spesso usato in senso largo.</p>
<div class="box"><b>Proposizione.</b> Ogni grafo semplice con n ≥ 2 ha due vertici dello stesso grado.<p><i>Dimostrazione.</i> I gradi stanno tra 0 e n−1. I valori 0 e n−1 non possono comparire insieme. Restano al più n−1 valori per n vertici: per il principio dei cassetti due coincidono. ∎</p></div>
<h3>Isomorfismo</h3><p>G e H sono isomorfi se esiste una biiezione f tra i vertici tale che uv è un arco di G se e solo se f(u)f(v) è un arco di H. Numero di vertici, di archi e successione dei gradi sono invarianti, ma non bastano: C<sub>6</sub> e due triangoli disgiunti li condividono.</p>
<h3>Alberi</h3><div class="box g"><b>Teorema.</b> Per un grafo con n vertici sono equivalenti: (a) è connesso e aciclico; (b) è connesso e ha n−1 archi; (c) tra ogni coppia di vertici esiste un unico cammino.</div>
<p><i>Idea della prova di (a) ⇒ (b).</i> Un albero con n ≥ 2 ha una foglia: l’estremo di un cammino di lunghezza massima. Tolta la foglia resta un albero; per induzione ha n−2 archi, quindi l’originale ne ha n−1. ∎</p>
<h3>Bipartiti e planari</h3><p><b>Teorema (König).</b> G è bipartito se e solo se non ha cicli dispari. <i>Prova.</i> La necessità segue dal fatto che i lati si alternano. Per la sufficienza, in ogni componente si colorano i vertici secondo la parità della distanza da una radice: un arco tra colori uguali produrrebbe un ciclo dispari. ∎</p>
<p>Per un grafo planare connesso vale V − E + F = 2. Se n ≥ 3 ogni faccia ha almeno 3 lati, quindi 3F ≤ 2E e <b>E ≤ 3V − 6</b>. K<sub>5</sub> ha 10 &gt; 9 archi: non è planare.</p>`,
eulero:`<h3>Enunciato</h3><div class="box g"><b>Teorema (Eulero–Hierholzer).</b> Un multigrafo connesso ammette un circuito euleriano se e solo se ogni vertice ha grado pari.</div>
<p><i>Necessità.</i> Ogni transito in un vertice usa due archi distinti; anche il primo e l’ultimo arco del circuito si accoppiano nel vertice iniziale. Dunque ogni grado è pari.</p>
<p><i>Sufficienza.</i> Sia T un sentiero di lunghezza massima. Se terminasse in v diverso dall’origine, T userebbe un numero dispari di archi in v; il grado pari lascerebbe un arco libero, contro la massimalità. Quindi T è chiuso. Se mancasse un arco, per connessione ce ne sarebbe uno, vw, con v su T. Percorrendo T a partire da v e poi vw si otterrebbe un sentiero più lungo: assurdo. ∎</p>
<p><b>Corollario.</b> Esiste un sentiero euleriano aperto se e solo se i vertici dispari sono esattamente due: si aggiunge un arco tra essi, si applica il teorema e lo si toglie.</p>
<h3>Scomposizioni</h3><p><b>Teorema (Veblen).</b> Tutti i gradi sono pari se e solo se gli archi si possono ripartire in cicli senza archi in comune.</p>
<p>Se un grafo connesso ha 2k vertici dispari, con k ≥ 1, servono esattamente k sentieri senza archi in comune per coprire tutti gli archi. Königsberg ha 4 vertici dispari: ne servono 2.</p>
<h3>Algoritmi</h3><p>Hierholzer incolla circuiti successivi e costa O(n + m). Fleury evita, quando può, gli archi la cui rimozione disconnette il resto: è intuitivo ma più lento.</p>
<h3>Grafi orientati</h3><p>Un digrafo con archi in un’unica componente fortemente connessa ha un circuito euleriano se e solo se in ogni vertice grado entrante = grado uscente.</p>
<h3>Confronto con Hamilton</h3><p>Un ciclo hamiltoniano visita ogni vertice una volta. Deciderne l’esistenza è NP-completo. Vale però una condizione sufficiente (<b>Dirac, 1952</b>): se n ≥ 3 e δ ≥ n/2, il ciclo esiste.</p>`,
matrice:`<h3>Definizione e algebra</h3><p>La matrice di adiacenza A ha A<sub>ij</sub> = 1 se ij è un arco, 0 altrimenti. Per grafi semplici non orientati è reale, simmetrica, con traccia nulla. Rinumerare i vertici produce PAP<sup>T</sup>, con P matrice di permutazione: gli autovalori sono invarianti per isomorfismo.</p>
<div class="box g"><b>Teorema.</b> (A<sup>L</sup>)<sub>ij</sub> è il numero di passeggiate di lunghezza L da i a j.</div>
<p><i>Dimostrazione.</i> Per L = 1 è la definizione. Poiché (A<sup>L+1</sup>)<sub>ij</sub> = Σ<sub>k</sub> (A<sup>L</sup>)<sub>ik</sub> A<sub>kj</sub>, ogni addendo conta le passeggiate il cui penultimo vertice è k. ∎</p>
<h3>Spettro</h3><p>Per il teorema spettrale A ha autovalori reali λ<sub>1</sub> ≥ … ≥ λ<sub>n</sub>. Si ha Σλ = 0, Σλ² = 2m e Σλ³ = 6 × numero di triangoli. Inoltre il grado medio ≤ λ<sub>1</sub> ≤ Δ. Grafi non isomorfi possono avere lo stesso spettro.</p>
<p><b>Esempio.</b> Per il triangolo gli autovalori sono 2, −1, −1: la somma dei quadrati è 6 = 2·3, quella dei cubi 6.</p>
<h3>Laplaciano</h3><p>L = D − A, con D matrice diagonale dei gradi. Vale x<sup>T</sup>Lx = Σ<sub>uv∈E</sub> (x<sub>u</sub> − x<sub>v</sub>)² ≥ 0. La molteplicità dell’autovalore 0 è il numero di componenti connesse.</p>
<p><b>Matrix-tree (Kirchhoff).</b> Cancellando una riga e la corrispondente colonna di L, il determinante conta gli alberi ricoprenti. Per il triangolo vale 3.</p>
<h3>Rappresentazioni</h3><p>La matrice occupa Θ(n²) memoria e verifica un arco in O(1). Le liste occupano Θ(n + m) ed elencano i vicini in O(deg v).</p>`,
logica:`<h3>Algebra booleana</h3><p>Su {0, 1} si definiscono a ∧ b = min(a, b), a ∨ b = max(a, b), ¬a = 1 − a. Valgono commutatività, associatività, distributività e le leggi di De Morgan.</p>
<h3>Proprietà dei grafi come formule</h3><p>Nella logica del primo ordine, con il predicato E(x, y):</p><ul><li>Nessun vertice isolato: ∀x ∃y E(x, y).</li><li>C’è un triangolo: ∃x ∃y ∃z (E(x,y) ∧ E(y,z) ∧ E(z,x)).</li><li>Diametro al più 2: ∀x ∀y (x = y ∨ E(x,y) ∨ ∃z (E(x,z) ∧ E(z,y))).</li></ul>
<p>La connessione dei grafi finiti, in generale, <b>non</b> è esprimibile al primo ordine: la logica del primo ordine descrive solo proprietà «locali», con un numero fissato di passi.</p>
<h3>Prodotto booleano e chiusura</h3><p>(A ⊙ B)<sub>ij</sub> = ∨<sub>k</sub> (A<sub>ik</sub> ∧ B<sub>kj</sub>). Dice se esiste un percorso, senza contarli. La matrice di raggiungibilità è I ∨ A ∨ A² ∨ … ∨ A<sup>n−1</sup> (potenze booleane): basta n−1 perché un cammino senza ripetizioni ha al più n−1 archi.</p>
<div class="box g"><b>Algoritmo di Warshall.</b> Per ogni k, per ogni i, j: R[i][j] ← R[i][j] ∨ (R[i][k] ∧ R[k][j]).<p><i>Invariante.</i> Dopo il passo k, R[i][j] = 1 se esiste un percorso con intermedi solo tra i primi k vertici. Costo O(n³). ∎</p></div>
<h3>Triangoli e amici in comune</h3><p>Per i ≠ j, (A²)<sub>ij</sub> = |N(i) ∩ N(j)|. I triangoli sono tr(A³)/6. L’indice di Jaccard è |N(i) ∩ N(j)| / |N(i) ∪ N(j)|.</p>`,
python:`<h3>Rappresentazione</h3><p>Il dizionario di insiemi dà accesso medio O(1) sia ai vicini sia al test di adiacenza.</p>
<h3>BFS</h3><pre>from collections import deque

def bfs(g, s):
    d = {s: 0}
    q = deque([s])
    while q:
        x = q.popleft()
        for y in g[x]:
            if y not in d:
                d[y] = d[x] + 1
                q.append(y)
    return d</pre>
<div class="box g"><b>Teorema.</b> Al termine d[v] è la distanza da s, per ogni v raggiungibile.<p><i>Dimostrazione.</i> Per induzione su k: la coda estrae tutti i vertici a distanza k prima di quelli a distanza k+1, e ogni vertice a distanza k+1 ha un vicino a distanza k. ∎</p></div>
<p>Ogni vertice entra in coda una volta e ogni arco è esaminato al più due: tempo O(n + m), memoria O(n).</p>
<h3>DFS senza ricorsione</h3><pre>def componenti(g):
    visti, n = set(), 0
    for s in g:
        if s in visti:
            continue
        n += 1
        pila = [s]
        visti.add(s)
        while pila:
            x = pila.pop()
            for y in g[x]:
                if y not in visti:
                    visti.add(y)
                    pila.append(y)
    return n</pre>
<h3>Circuito di Hierholzer</h3><p>Presuppone grafo semplice connesso con gradi pari.</p><pre>def circuito(g, s):
    h = {x: set(v) for x, v in g.items()}
    pila, giro = [s], []
    while pila:
        x = pila[-1]
        if h[x]:
            y = h[x].pop()
            h[y].remove(x)
            pila.append(y)
        else:
            giro.append(pila.pop())
    return giro</pre>
<h3>Complessità</h3><p>Il prodotto di matrici scritto con tre cicli costa O(n³). Con n = 10.000 sono mille miliardi di operazioni: per grafi radi si lavora con le liste.</p>`
});
