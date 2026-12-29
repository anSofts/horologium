# Registro delle modifiche

[English](CHANGELOG.md) | **Italiano**

Il formato segue [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/) e le versioni seguono il [versionamento semantico](https://semver.org/lang/it/).

## [2.6.0] - 2026-12-29

### Aggiunto

- Omega 8800, l'ottavo calibro: movimento automatico a 3,5 Hz con scappamento Co-Axial, bilanciere senza racchetta e data a ore 6. 119 componenti, 14 modalità, 15 lezioni, smontaggio in 19 fasi. Omega non pubblica disegni né denti: gli assi vengono dalle sue fotografie, il resto è una ricostruzione dichiarata.
- Scappamento co-assiale come modulo che non appartiene a nessun calibro, risolto dai suoi contatti. Vedi [COAXIAL_MODULE](docs/it/COAXIAL_MODULE.md).
- Laboratorio degli scappamenti: ancora svizzera e Co-Axial affiancati, a fase uguale o a tempo uguale, passo per passo, con pezzi, contatti e percorso dell'energia di ogni fase. Vedi [ESCAPEMENT_LAB](docs/it/ESCAPEMENT_LAB.md).
- Regolazione fine con l'inerzia del bilanciere, per i movimenti senza racchetta.

### Modificato

- Il motore condiviso riceve lo scappamento attraverso un contratto, con fasi, percorso dell'energia e contatti. Forme e moto dei sette calibri precedenti sono invariati.

## [2.5.0] - 2026-12-29

### Aggiunto

- IWC 79261, il settimo calibro: il cronografo del 7750 con il blocco calendario perpetuo di Kurt Klaus. Giorno, data, mese, anno a quattro cifre e luna, mossi da una sola leva e regolati insieme dalla corona. 183 componenti, 24 modalità, 28 lezioni. Il calendario nasce da tacche e denti, non dal calendario del computer, e mostra il 29 febbraio 2100 come l'originale. Il cambio avviene alle 0:00:01, per scelta del modello: IWC dice solo fra le 0:00 e l'1:00. Il quadrante è un disegno originale con il logo Horologium. Vedi [fonti e limiti](docs/it/calibres/iwc-79261/sources.md).
- Tempo accelerato fino a un giorno al secondo, su tutti i calibri, con le nuove velocità 600× e 86400×. Una barra mostra il moltiplicatore e il tempo simulato, e riporta alla velocità normale. Vedi [TIME_WARP](docs/it/TIME_WARP.md).
- Energia continua, una modalità per dimostrazione in cui il movimento cammina senza usare la molla. È spenta se non la si chiede, e l'interfaccia dice quando è accesa.

### Modificato

- Il motore del 7750 è diviso in una parte condivisa con il 79261 e nei suoi giorno e data. Forme e movimento dei sei calibri precedenti sono identici alla versione 2.4.0.
- Sopra 60×, l'istante in cui il cronografo parte o si ferma non dipende più dai fotogrammi.

### Corretto

- Nella dimostrazione il rotore dei calibri che caricano in un solo verso (7750, 9075, 79261) oscillava avanti e indietro. Ora gira solo nel verso che carica. La carica era già giusta; a mano e con il moto inerziale la massa gira ancora libera nell'altro verso, come nei movimenti reali.

## [2.4.0] - 2026-12-28

### Aggiunto

- Nuovo quadrante e nuove sfere per l'NH35A: soleil petrolio che segue la luce, indici applicati con bordi lucidi e materiale luminescente incassato, sfere sfaccettate con un lato lucido e uno spazzolato, cornice metallica attorno alla data. La sfera dei minuti ora arriva alla minuteria. Il movimento non cambia.

### Modificato

- Quadrante e sfere sono ora separati dal movimento. Ogni calibro dichiara i punti che offre, e su quelli si monta un design senza toccare la meccanica. Il precedente quadrante blu dell'NH35A è conservato come secondo design; l'interfaccia non ha ancora un comando per sceglierlo. Vedi [DISPLAYS](docs/it/DISPLAYS.md).
- Le parti meccaniche costruite allo stesso modo in più calibri sono scritte una volta sola. Forme, movimento e immagini degli altri cinque calibri sono identici alla versione 2.3.0.

## [2.3.0] - 2026-12-28

### Aggiunto

- ETA/Unitas 6497-1, il quarto calibro: carica manuale, piccoli secondi a ore 9, 18.000 alternanze all'ora, senza fermo dei secondi. 74 componenti, 13 modalità, 14 lezioni e lo smontaggio nell'ordine di ETA.
- Il suo quadrante è di madreperla invecchiata, con lancette a foglia e logo Horologium in oro bruno.
- Una modalità per i piccoli secondi, e un avviso quando una molla agganciata ferma la corona a carica completa.
- Miyota 9075, un flyer GMT: lancetta delle 24 ore per l'ora di casa, lancetta delle ore e data spostate a ore intere mentre il movimento è in marcia, quadrante con scala interna delle 24 ore. 126 componenti, 15 modalità, 18 lezioni.
- Un pannello per il secondo fuso orario, nei calibri che ne hanno uno. L'ora locale e quella GMT si scelgono separatamente, e il pulsante dell'ora di sistema le mantiene.
- Breguet 569, un tourbillon a carica manuale con conoide e catena: gabbia da un giro al minuto, conoide epicicloidale che mantiene la marcia durante la carica, 152 maglie, stella d'arresto, indicatore di riserva. 177 componenti, 17 modalità, 18 lezioni. Spirale con curva Breguet, virola e piedino, flessa come un’unica lamina elastica. Gabbia, porta-pitone e viti di regolazione seguono le fotografie del tourbillon reale.

### Modificato

- La licenza è ora la GNU AGPL, versione 3, invece di MIT. Il codice pubblicato prima di questo cambio resta disponibile con licenza MIT.
- Ogni calibro dichiara che cosa fanno le posizioni della corona, se il bilanciere si ferma durante la messa all'ora e come termina la molla. I tre calibri precedenti si comportano come prima.
- La pagina iniziale mostra i calibri in una, due o tre colonne.

### Corretto

- Un movimento poteva non essere costruito in un browser che arrotonda diversamente l'ultima cifra dei seni. Il difetto è emerso sul 6497-1 e poteva riguardare anche il 2824-2.
- La barra in basso arrotondava la frequenza a un numero intero di hertz.

## [2.2.2] - 2026-12-27

### Corretto

- Dopo una sospensione della pagina oltre le 12 ore la riserva di carica e, in rari casi, la data erano sbagliate. Ora l'orologio marcia per il tempo davvero trascorso; se la riserva finisce prima, si ritrova fermo.
- Il pulsante dell'ora di sistema corregge ora anche il giorno quando le lancette sono già giuste, e imposta anche un orologio con la molla scarica.
- L'ora legale e il cambio di fuso orario spostano le lancette senza consumare la riserva di carica.

## [2.2.1] - 2026-12-27

### Modificato

- I tre calibri condividono la stessa base del motore, e l'NH35A ha una cartella propria come gli altri. Geometria e moto non cambiano; gli indirizzi di importazione precedenti, usati da altri programmi, continuano a funzionare.
- NH35A: la pausa ferma anche il rotore, e il tempo passato con la pagina sospesa si toglie dalla riserva di carica, come sugli altri calibri.

### Corretto

- 2824-2: con la corona in posizione 1 l'avviso «gira a vuoto» compariva in senso orario, mentre la data avanzava. Ora compare nell'altro verso.
- Un passo singolo rifiutato dal movimento, con la corona in posizione 2 o la molla scarica, era mostrato come una pausa mentre l'orologio poteva marciare. Ora l'interfaccia segue il motore e dice perché il passo è rifiutato.
- Scegliere una riga visibile in parte nell'elenco dei componenti non fa più scorrere l'elenco.

### Aggiunto

- Test di regressione che confronta geometria e moto dei tre calibri con un riferimento salvato.
- Test dei comandi di marcia, test di velocità separati e controlli nel browser di marcia, cronologia ed elenco dei componenti.

## [2.2.0] - 2026-12-27

### Corretto

- 7750: la spirale era avvolta al contrario, e pitone e spine erano scambiati. Ora seguono i disegni ETA del 7750, come il ponte del bilanciere, il portapitone e la racchetta.
- 7750: l'organo di regolazione era mostrato come una vite a intaglio. È una piccola asta.

### Aggiunto

- 7750: regolazione fine funzionante. L'asta si sposta lungo la sua scala, sul modello o nel pannello; nuove modalità, vista e lezione.

## [2.1.1] - 2026-12-26

### Modificato

- Il logo Horologium è in rilievo sui tre quadranti: bianco satinato sull'NH35A, acciaio sul 7750 e azzurrato a caldo sul 2824-2. Prende il posto del nome stampato. Meccanica e lancette sono invariate.

### Aggiunto

- Logo 3D condiviso, da collocare a qualsiasi misura su un quadrante, in più finiture.

## [2.1.0] - 2026-12-26

Terzo calibro, l'ETA 2824-2, e una pagina iniziale con un indirizzo per ogni calibro. Il responsabile del progetto ha approvato la meccanica del 2824-2 il 26 dicembre 2026.

### Aggiunto

- Terzo calibro, l'ETA 2824-2: 104 componenti misurati sui disegni ETA, motore proprio a 28.800 alternanze all'ora, secondi al centro, data semi-istantanea con correzione rapida, fermo macchina, carica nei due versi e manuale.
- 13 modalità e 17 lezioni guidate per il 2824-2.
- Regolatore ETACHRON del 2824-2 con regolazione fine funzionante: vite eccentrica, racchetta, lunghezza attiva della spirale, frequenza.
- Pagina iniziale con i tre calibri, e un indirizzo per ciascuno: `calibres/nh35/`, `calibres/7750/`, `calibres/2824-2/`. I collegamenti come `?calibre=eta7750` continuano a funzionare, e `?lang=it` apre una pagina in italiano.
- Validazione quantitativa con report (`npm run validate`) e controlli di pagine e indirizzi nel browser (`npm run validate:pages`).
- Documentazione tecnica del 2824-2 in inglese e italiano.

### Modificato

- Il sito si apre sulla pagina iniziale invece che sull'NH35A.
- La logica di marcia, ora civile e corona del motore del 7750, e i suoi strumenti di costruzione, sono ora codice condiviso. Geometria e moto di NH35A e 7750 sono invariati.

### Corretto

- Messa all'ora del 7750: il pannello indicava al contrario i due versi della corona. Il movimento era giusto.

## [2.0.0] - 2026-12-26

Secondo calibro, l'ETA Valjoux 7750, e architettura multi-calibro. Il responsabile del progetto ha approvato la meccanica del 7750 il 26 dicembre 2026.

### Aggiunto

- Secondo calibro, il cronografo automatico ETA Valjoux 7750: 152 componenti, motore cinematico proprio a 28.800 alternanze all'ora, giorno e data, carica automatica in un solo verso.
- Cronografo con avvio, arresto, ripresa e azzeramento attraverso camma a tre livelli, pignone oscillante, freno, martelli e camme a cuore; l'azzeramento in marcia è inibito meccanicamente.
- Contatori dei 30 minuti e delle 12 ore con trasmissioni proprie, quadrante cronografico, sei lancette e pulsanti 3D funzionanti.
- 19 modalità e 21 lezioni guidate per il 7750, con rallentatore delle leve.
- Selettore dei calibri con le specifiche, e collegamenti come `?calibre=eta7750`.
- Documentazione tecnica del 7750 in inglese e italiano, con fonti, gradi di affidabilità e ipotesi.

### Modificato

- Ogni calibro si apre completamente assemblato, visto di fronte dal quadrante, con il rotore in modalità inerziale e fermo. Sostituisce la vista obliqua dal fondello dell'NH35A.
- Le schede delle lezioni sono più brevi e la camera tiene il soggetto fuori dal loro ingombro.
- Architettura multi-calibro: ogni calibro realizza contratti comuni ed è caricato quando serve. Dati, geometria e moto dell'NH35A sono invariati.
- Durante la visita guidata l'ora di sistema torna quando si lascia una lezione che aveva cambiato la velocità, non solo alla fine.

## [1.0.0] - 2026-12-25

Prima versione pubblica, con il calibro TMI NH35A.

### Aggiunto

- Modello 3D procedurale del movimento con 111 componenti, schede e gradi di affidabilità.
- Motore cinematico per treno del tempo, scappamento ad ancora svizzera, minuteria, calendario, meccanismo della corona, carica manuale e automatica.
- Dodici modalità, fra cui vista esplosa, raggi X, sezione e smontaggio a fasi.
- Sincronizzazione di sfere e data con l'orologio del dispositivo.
- Velocità da 0,01× a 3600× e passi singoli fra le fasi dello scappamento.
- Quadrante e sfere a matita dimostrativi, che si possono nascondere.
- Visita guidata di dieci lezioni.
- Interfaccia in inglese (predefinito) e italiano, per computer, tablet e telefono.
- Test cinematici, geometrici e strutturali.
- Documentazione in inglese e italiano.

[2.6.0]: https://github.com/anSofts/horologium/releases/tag/v2.6.0
[2.5.0]: https://github.com/anSofts/horologium/releases/tag/v2.5.0
[2.4.0]: https://github.com/anSofts/horologium/releases/tag/v2.4.0
[2.3.0]: https://github.com/anSofts/horologium/releases/tag/v2.3.0
[2.2.2]: https://github.com/anSofts/horologium/releases/tag/v2.2.2
[2.2.1]: https://github.com/anSofts/horologium/releases/tag/v2.2.1
[2.2.0]: https://github.com/anSofts/horologium/releases/tag/v2.2.0
[2.1.1]: https://github.com/anSofts/horologium/releases/tag/v2.1.1
[2.1.0]: https://github.com/anSofts/horologium/releases/tag/v2.1.0
[2.0.0]: https://github.com/anSofts/horologium/releases/tag/v2.0.0
[1.0.0]: https://github.com/anSofts/horologium/releases/tag/v1.0.0
