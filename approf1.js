window.APPR=Object.assign(window.APPR||{},{
grafi:`<h3>Perché astrarre</h3><p>Un grafo G = (V, E) butta via tutto tranne le relazioni. Per questo lo stesso ragionamento vale per amicizie, molecole, orari e reti elettriche. Due grafi si dicono <b>isomorfi</b> se sono lo stesso grafo con nomi o disegno diversi: esiste una corrispondenza tra i vertici che conserva gli archi. Devono avere lo stesso numero di vertici, archi e gli stessi gradi, ma questo non basta: un ciclo di 6 vertici e due triangoli separati hanno tutti grado 2, eppure il primo è connesso e il secondo no.</p>
<h3>Famiglie importanti</h3><ul><li><b>Completo K<sub>n</sub></b>: tutte le coppie unite, n(n−1)/2 archi. K<sub>10</sub> ne ha 45.</li><li><b>Ciclo C<sub>n</sub></b>: un anello, tutti di grado 2.</li><li><b>Stella</b>: un centro unito a tutti, il modello di un hub.</li><li><b>Bipartito</b>: due gruppi e archi solo tra un gruppo e l’altro (studenti e corsi). Un grafo è bipartito se e solo se non ha cicli di lunghezza dispari.</li></ul>
<h3>Alberi</h3><p>Un albero è connesso e senza cicli. Ha n−1 archi, tra due vertici c’è un solo cammino e togliendo un arco qualsiasi si spezza. Cartelle del computer e tabelloni dei tornei sono alberi. Ogni grafo connesso contiene un <b>albero ricoprente</b>, che tocca tutti i vertici: è il modo più economico di tenerli collegati.</p>
<h3>Grafi planari</h3><p>Un grafo è planare se si può disegnare senza incroci. Per un disegno planare connesso vale la formula di Eulero: <b>V − E + F = 2</b>, contando anche la faccia esterna. Nel quadrato: 4 − 4 + 2 = 2. K<sub>5</sub> non è planare.</p>
<h3>Esercizio guidato</h3><p>In una festa di 6 persone tutti si stringono la mano una volta. Strette: 6·5/2 = 15. Ogni persona ha grado 5 e la somma 30 = 2·15.</p>`,
eulero:`<h3>Il contesto</h3><p>Nel 1736 Eulero presentò il problema come un esempio di «geometria di posizione»: contano le connessioni, non le misure. Non disegnò il grafo come facciamo oggi, ma il suo ragionamento è quello su cui si fonda la teoria.</p>
<h3>Perché la condizione è necessaria</h3><p>Segui il percorso: ogni volta che attraversi un vertice intermedio consumi un arco in entrata e uno in uscita. Quindi il suo grado è la somma di coppie, cioè pari. Solo partenza e arrivo, se diversi, hanno un arco spaiato.</p>
<h3>Perché è sufficiente (Hierholzer)</h3><ul><li>Con tutti i gradi pari, parti da un vertice e cammina senza ripetere archi. Puoi bloccarti solo al punto di partenza: altrove, se sei entrato, resta un’uscita.</li><li>Se restano archi, per la connessione un vertice del giro ne ha di inutilizzati.</li><li>Da lì fai un nuovo giro e inseriscilo nel primo. Ripeti finché gli archi finiscono.</li></ul><p>Con due vertici dispari aggiungi un arco finto tra loro, trovi il circuito e poi togli l’arco: resta il cammino.</p>
<h3>Esempio</h3><p>Triangoli ABC e ADE uniti in A. Gradi: A = 4, gli altri 2. Circuito: A→B→C→A→D→E→A.</p>
<h3>Parente difficile: Hamilton</h3><p>Un cammino <b>hamiltoniano</b> visita ogni <i>vertice</i> una volta. Sembra simile, ma non si conosce un criterio rapido e generale come quello di Eulero: il problema è NP-completo.</p>`,
matrice:`<h3>Proprietà</h3><p>In un grafo semplice non orientato la somma di tutte le celle vale 2E. Nei grafi orientati vale E: la riga dà il grado uscente, la colonna quello entrante. La <b>trasposta</b> (righe e colonne scambiate) inverte tutte le frecce.</p>
<h3>L’ordine dei nomi</h3><p>Cambiando l’ordine dei vertici la matrice cambia aspetto, ma il grafo è lo stesso: si permutano insieme righe e colonne.</p>
<h3>Quanto costa</h3><table><tr><th>Operazione</th><th>Matrice</th><th>Lista</th></tr><tr><td>Memoria</td><td>n²</td><td>n + E</td></tr><tr><td>C’è l’arco i–j?</td><td>immediato</td><td>scorro i vicini di i</td></tr><tr><td>Elencare i vicini</td><td>n controlli</td><td>solo i vicini</td></tr></table>
<p>Con 10.000 vertici e 30.000 archi non orientati la matrice ha 100 milioni di celle, la lista 60.000 voci.</p>
<h3>Matrice di incidenza</h3><p>È un’altra tabella: vertici sulle righe, archi sulle colonne, 1 se l’arco tocca il vertice. Senza cappi, ogni colonna ha esattamente due 1: è il lemma delle strette di mano.</p>`,
logica:`<h3>Altri connettivi</h3><p><b>XOR</b> è vero se i due valori sono diversi: tra due righe trova chi è amico di uno solo. <b>p → q</b> è falso soltanto se p è vero e q falso.</p>
<h3>Leggi di De Morgan</h3><p>NOT (p AND q) = (NOT p) OR (NOT q). NOT (p OR q) = (NOT p) AND (NOT q). «Non amico di entrambi» significa che manca almeno una delle due amicizie.</p>
<h3>Perché M² funziona</h3><p>(M²)[i][j] = somma su k di M[i][k]·M[k][j]. Ogni addendo vale 1 solo se esiste la strada i→k→j. Ripetendo il ragionamento, M<sup>L</sup> conta i <b>cammini di L passi</b>, con possibili ripetizioni di vertici e archi.</p>
<h3>Contare i triangoli</h3><p>La diagonale di M³ conta i giri di 3 passi. In un grafo semplice non orientato ogni triangolo è contato 6 volte (3 partenze per 2 versi): triangoli = somma della diagonale / 6. In un triangolo la diagonale è 2, 2, 2: 6/6 = 1.</p>
<h3>Somiglianza tra persone</h3><p>Indice di Jaccard: amici in comune divisi per amici di almeno uno dei due. Se sono 2 su 8, vale 0,25.</p>`,
python:`<h3>Dal file di amicizie al grafo</h3><p>Di solito si parte da un elenco di coppie:</p><pre>coppie = [("Anna","Bruno"), ("Anna","Chiara")]
grafo = {}
for a, b in coppie:
    grafo.setdefault(a, set()).add(b)
    grafo.setdefault(b, set()).add(a)</pre>
<h3>Ricostruire il percorso</h3><p>La BFS può ricordare da chi è arrivata a ogni vertice:</p><pre>def percorso(g, da, a):
    prima = {da: None}
    coda = [da]
    for x in coda:
        for y in g[x]:
            if y not in prima:
                prima[y] = x
                coda.append(y)
    if a not in prima: return None
    strada = []
    while a is not None:
        strada.append(a)
        a = prima[a]
    return strada[::-1]</pre>
<h3>DFS: andare in profondità</h3><p>Invece di procedere a livelli, segue una strada fino in fondo e poi torna indietro:</p><pre>def dfs(g, x, visti):
    visti.add(x)
    for y in g[x]:
        if y not in visti:
            dfs(g, y, visti)</pre>
<h3>Contare le componenti</h3><pre>def componenti(g):
    visti, n = set(), 0
    for x in g:
        if x not in visti:
            dfs(g, x, visti)
            n += 1
    return n</pre><p>Ogni nuova partenza scopre un pezzo separato. Su reti molto grandi la ricorsione può superare il limite di Python: meglio usare una pila (una lista con <code>pop()</code>).</p>`
});
