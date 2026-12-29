# Horologium

**Laboratorio interattivo di orologeria**

[English](README.md) | **Italiano**

[![Licenza: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)

Un simulatore 3D interattivo di orologi meccanici, eseguito nel browser e realizzato con Three.js. Insegna i principi dell'orologeria meccanica con geometria dettagliata, cinematica in tempo reale e visualizzazione interattiva.

**[Apri la demo online](https://ansofts.it/horologium)**, oppure clona il repository ed esegui l'applicazione sul tuo computer.

Gli stessi calibri sono anche un salvaschermo per macOS, Windows e Linux: **[Horologium Screensaver](https://github.com/anSofts/Horologium-Screensaver)**.

![Pagina iniziale con i otto calibri](docs/screenshots/landing.webp)

Il sito si apre su una pagina con i otto calibri, in inglese (predefinito) e in italiano. Dentro una simulazione, il titolo in alto cambia calibro:

| Calibro | Tipo | Indirizzo | Disponibile da |
| --- | --- | --- | --- |
| **TMI NH35A** | Automatico con data | `calibres/nh35/` | Versione 1.0.0 |
| **ETA Valjoux 7750** | Cronografo automatico con giorno e data | `calibres/7750/` | Versione 2.0.0 |
| **ETA 2824-2** | Automatico con secondi al centro e data | `calibres/2824-2/` | Versione 2.1.0 |
| **ETA/Unitas 6497-1** | Carica manuale con piccoli secondi | `calibres/6497-1/` | Versione 2.3.0 |
| **Miyota 9075** | Automatico flyer GMT con data | `calibres/9075/` | Versione 2.3.0 |
| **Breguet 569** | Tourbillon a carica manuale con conoide e catena | `calibres/569/` | Versione 2.3.0 |
| **IWC 79261** | Cronografo automatico con calendario perpetuo | `calibres/79261/` | Versione 2.5.0 |
| **Omega 8800** | Automatico con scappamento Co-Axial e data | `calibres/8800/` | Versione 2.6.0 |

Il [laboratorio degli scappamenti](docs/it/ESCAPEMENT_LAB.md), in `escapements/`, affianca un'ancora svizzera e il Co-Axial.

I collegamenti della versione 2.0, come `?calibre=eta7750`, continuano a funzionare. `?lang=it` apre qualsiasi pagina in italiano.

> Horologium è un progetto didattico indipendente. Non è affiliato, approvato o sponsorizzato da TMI (Time Module), Seiko, ETA, Unitas, Valjoux, Breguet, Swatch Group, IWC, Richemont, Miyota, Citizen, Omega o altri produttori. I nomi dei prodotti appartengono ai rispettivi titolari e servono solo a identificare i movimenti.

## Indice

[Schermate](#schermate) · [Obiettivi](#obiettivi-didattici) · [Funzioni](#funzioni) · [NH35A](#specifiche-dellnh35a) · [Valjoux 7750](#eta-valjoux-7750) · [ETA 2824-2](#eta-2824-2) · [ETA/Unitas 6497-1](#etaunitas-6497-1) · [Miyota 9075](#miyota-9075) · [Breguet 569](#breguet-569) · [IWC 79261](#iwc-79261) · [Omega 8800](#omega-8800) · [Architettura](#architettura) · [Motore cinematico](#motore-cinematico) · [Uso in locale](#uso-in-locale) · [Privacy](#privacy) · [Compatibilità](#compatibilità) · [Fonti](#fonti) · [Limiti](#limiti) · [Roadmap](#roadmap) · [Contribuire](#contribuire) · [Licenza](#licenza)

## Schermate

| Lato fondello | Vista esplosa |
| --- | --- |
| ![Lato fondello con il rotore](docs/screenshots/caseback.webp) | ![Vista esplosa lungo l'asse del movimento](docs/screenshots/exploded.webp) |
| **Scappamento** | **Treno del tempo** |
| ![Ruota di scappamento, ancora e disco](docs/screenshots/escapement.webp) | ![Bariletto, ruote, scappamento e bilanciere](docs/screenshots/going-train.webp) |
| **Carica automatica** | **Telefono** |
| ![Dentatura del rotore, ruote di riduzione e leva di carica](docs/screenshots/automatic-winding.webp) | <img src="docs/screenshots/mobile.webp" alt="Layout per telefono con il quadrante" width="240"> |

## Obiettivi didattici

- Mostrare come l'energia passa dalla corona o dal rotore alla molla, poi al treno e al bilanciere.
- Rendere leggibili i moti veloci o nascosti con rallentatore, passi singoli, trasparenze e sezioni.
- Collegare ogni movimento visibile a un rapporto di trasmissione verificabile.
- Dichiarare quali dati sono documentati e quali ricostruiti o stimati.

## Funzioni

L'elenco descrive l'NH35A; il cronografo è descritto [più avanti](#eta-valjoux-7750).

- **111 componenti** con geometria procedurale, elenco con ricerca e una scheda per ogni parte: funzione, codice TMI quando è documentato, dimensioni, fonti e grado di affidabilità.
- **Dodici modalità**: completo, esploso, treno del tempo, scappamento, automatico, carica manuale, calendario, corona e leve, flusso di energia, raggi X, sezione e smontaggio.
- **Ora di sistema**: ore, minuti, secondi e data seguono l'orologio del dispositivo.
- **Controllo del tempo** da 0,01× a 86400×, un giorno al secondo, con il [tempo simulato sempre a schermo](docs/it/TIME_WARP.md), pausa, azzeramento e passo di una singola fase dello scappamento.
- **Corona a tre posizioni**: carica, correzione rapida della data e messa all'ora con fermo dei secondi. Un avviso segnala l'intervallo 21:00–04:00, in cui la correzione rapida è vietata.
- **Rotore** fermo, mosso a mano, in oscillazione dimostrativa o secondo un modello inerziale qualitativo.
- **Smontaggio e rimontaggio** in 14 fasi, nell'ordine delle figure TMI.
- **Piano di sezione** su tre assi, con posizione e rotazione.
- **Visita guidata** di dieci lezioni.
- **Quadrante e sfere dimostrativi**, che si possono nascondere.
- Ogni parte si può isolare, nascondere, rendere trasparente e inquadrare, e se ne può seguire la catena di trasmissione.

## Specifiche dell'NH35A

| Caratteristica | Valore |
| --- | --- |
| Tipo | Automatico con carica manuale, data e fermo dei secondi |
| Diametro | 27,40 mm, oppure 29,36 mm con il distanziale |
| Altezza | 5,32 mm |
| Rubini | 24 |
| Frequenza | 21.600 alternanze all'ora (3 Hz) |
| Riserva di carica | Circa 41 ore |
| Carica | Rotore bidirezionale e corona |

I valori provengono dai documenti TMI elencati in [Fonti](#fonti).

## ETA Valjoux 7750

| Caratteristica | Valore |
| --- | --- |
| Tipo | Cronografo automatico con carica manuale, giorno, data e fermo dei secondi |
| Diametro | 30,00 mm |
| Altezza | 7,90 mm |
| Rubini | 25 |
| Frequenza | 28.800 alternanze all'ora (4 Hz) |
| Riserva di carica | 54 ore tipiche, 48 ore minime |
| Carica | Rotore in un solo verso, e corona |
| Cronografo | 60 secondi al centro, 30 minuti alle 12, 12 ore alle 6; comando a camma, pignone oscillante |

Valori della comunicazione tecnica ETA, revisione 19 del 24 novembre 2026.

![Avvio, arresto e azzeramento del cronografo, con le leve rallentate](docs/screenshots/eta-7750/chronograph-sequence.webp)

| Quadrante | Fondello |
| --- | --- |
| ![Quadrante con il cronografo in marcia](docs/screenshots/eta-7750/dial.webp) | ![Fondello con il rotore](docs/screenshots/eta-7750/caseback.webp) |
| **Azzeramento: martelli sulle camme a cuore** | **Pignone oscillante** |
| ![Doppio martello appoggiato su due cuori](docs/screenshots/eta-7750/reset.webp) | ![Pignone oscillante fra ruota dei secondi e ruota cronografica](docs/screenshots/eta-7750/pinion-engaged.webp) |
| **Vista esplosa** | **Contaore, lato quadrante** |
| ![7750 esploso](docs/screenshots/eta-7750/exploded.webp) | ![Contaore, martello e blocco](docs/screenshots/eta-7750/hour-counter.webp) |
| **Regolazione fine** | |
| ![Asta sulla scala + e −, racchetta e spirale](docs/screenshots/eta-7750/regulator.webp) | |

- **152 componenti**, 20 modalità e 22 lezioni con fonti e approssimazioni dichiarate.
- **Un cronografo mosso dalle sue leve.** Un pulsante muove una leva, la leva gira la camma a tre livelli e ogni altro pezzo segue l'angolo della camma: pignone, freno, martelli e blocco delle ore. I pulsanti sullo schermo e quelli del modello danno lo stesso comando.
- **L'azzeramento in marcia non fa nulla**, per la ragione reale: la leva passa davanti alla camma senza toccarla.
- **Azzeramento risolto sulle camme a cuore.** La rotazione nasce dal contatto fra il martello piano e il profilo del cuore: il verso dipende quindi da dov'era la lancetta.
- **Tre contatori diversi**: i secondi con il pignone oscillante, i minuti con uno scatto a giro, le ore per attrito dal bariletto.
- **Rallentatore delle leve** fino a 0,02×, mentre l'orologio mantiene la sua velocità.
- **Regolazione fine con l'asta**, che non ha viti: si spinge lungo la scala + e −, sul modello o nel pannello, e la seguono racchetta, spirale, frequenza, lancette e cronografo. L'intervallo è del modello.
- **Tutto continua a funzionare nella vista esplosa**, cronografo compreso.
- **Ora e cronografo sono separati.** Regolare le lancette o seguire l'orologio del dispositivo non tocca mai il cronografo.

ETA non pubblica una tabella dei denti. I denti sono stati contati sui suoi disegni, e treno, minuteria e contatori danno poi velocità esatte. I documenti su [fonti, ricostruzione e ipotesi](docs/it/calibres/eta-7750/) dicono che cosa è verificato, ricostruito o stimato.

## ETA 2824-2

| Caratteristica | Valore |
| --- | --- |
| Tipo | Automatico con carica manuale, secondi al centro, data e fermo macchina |
| Diametro | 25,60 mm, 26,00 mm totali |
| Spessore | 4,60 mm |
| Rubini | 25 |
| Frequenza | 28.800 alternanze all'ora (4 Hz) |
| Riserva di marcia | 42 ore tipiche, 38 ore minime |
| Carica | Rotore nei due versi, e corona |

Valori della comunicazione tecnica ETA, revisione 25, e delle informazioni di fabbricazione, revisione 10.

| Quadrante | Fondello |
| --- | --- |
| ![Quadrante argento con lancette blu](docs/screenshots/eta-2824-2/dial.webp) | ![Fondello con rotore, bilanciere e regolatore](docs/screenshots/eta-2824-2/caseback.webp) |
| **Due ruote d'inversione** | **Rinvio e leva stop** |
| ![Dentatura del rotore, invertitrici e riduzione](docs/screenshots/eta-2824-2/automatic.webp) | ![Meccanismo di corona con la corona estratta](docs/screenshots/eta-2824-2/keyless.webp) |

![Regolatore ETACHRON con il pannello della regolazione fine](docs/screenshots/eta-2824-2/regulator.webp)

- **104 componenti**, 13 modalità e 17 lezioni con fonti e approssimazioni dichiarate.
- **Misurato sui disegni vettoriali ETA**: assi, profili e denti. I conteggi del ruotismo coincidono con fotografie al microscopio indipendenti.
- **Carica nei due versi** con due ruote d'inversione che si danno il cambio.
- **Meccanismo di corona risolto dai contatti**: un solo rinvio si sposta fra correttore della data e ruota di minuteria, e la leva stop raggiunge l'orlo del bilanciere solo a corona tutta estratta.
- **Regolazione fine funzionante.** La vite eccentrica muove la racchetta, la racchetta cambia la lunghezza attiva della spirale, e frequenza e lancette seguono. L'intervallo appartiene al modello.
- **Lancetta dei secondi sul ruotismo**, otto passi al secondo.

Le [note tecniche](docs/it/calibres/eta-2824-2/) riportano specifiche, ricostruzione, cinematica e ipotesi, con un [report di validazione](docs/it/calibres/eta-2824-2/validation-report.md) di 116 controlli misurati.

## ETA/Unitas 6497-1

| Caratteristica | Valore |
| --- | --- |
| Tipo | Carica manuale, piccoli secondi a ore 9 con la corona a ore 3, senza fermo dei secondi |
| Diametro | 36,60 mm, 37,20 mm totali |
| Spessore | 4,50 mm |
| Rubini | 17 |
| Frequenza | 18.000 alternanze all'ora (2,5 Hz) |
| Riserva di marcia | 52 ore tipiche, 46 ore minime |
| Carica | Solo dalla corona |

Valori dalla comunicazione tecnica ETA, revisione 13, e dalle informazioni di fabbricazione, revisione 04. La variante è il **6497-1**; il 6497-2 batte a 21.600 e non è riprodotto.

| Quadrante | Fondello |
| --- | --- |
| ![Quadrante di madreperla invecchiata con piccoli secondi a ore 9 e lancette oro bruno](docs/screenshots/eta-6497-1/dial.webp) | ![Fondello con bilanciere, rocchetto e ruota a corona](docs/screenshots/eta-6497-1/caseback.webp) |
| **Scappamento** | **Messa all'ora** |
| ![Ruota di scappamento da 15 denti e ancora](docs/screenshots/eta-6497-1/escapement.webp) | ![Meccanismo di corona con la corona estratta](docs/screenshots/eta-6497-1/keyless.webp) |

- **74 componenti**, 13 modalità e 14 lezioni con fonti e approssimazioni dichiarate.
- **Misurato sui disegni vettoriali ETA**: assi, ponti, leve e quasi tutti i denti. Lo smontaggio segue al contrario l'ordine di ETA.
- **Quadrante originale** in madreperla invecchiata, i cui colori cambiano con l'angolo di vista, con lancette e logo Horologium in oro bruno.
- **La corona si ferma a carica completa**, perché la molla è agganciata e non ha una brida che slitta.
- **Il movimento continua a funzionare durante la messa all'ora**, come indica ETA: non c'è leva stop.
- **La freccia regola la marcia** girando direttamente la racchetta.

Le [note tecniche](docs/it/calibres/eta-6497-1/) riportano specifiche, ricostruzione e cinematica.

## Miyota 9075

| Caratteristica | Valore |
| --- | --- |
| Tipo | Automatico flyer GMT: lancetta delle 24 ore per l'ora di casa, lancetta delle ore a passi interi, data a ore 3 |
| Diametro | 25,60 mm, 26,00 mm in tutto |
| Spessore | 4,92 mm |
| Rubini | 24 |
| Frequenza | 28.800 alternanze all'ora (4 Hz) |
| Riserva di marcia | circa 42 ore |
| Carica | Rotore in un solo verso, e corona |

Valori da specifica, disegni e manuale di istruzioni Miyota.

| Quadrante | Fondello |
| --- | --- |
| ![Quadrante petrolio con scala interna delle 24 ore e quattro lancette](docs/screenshots/miyota-9075/dial.webp) | ![Fondello con rotore, bariletto e ruote di riduzione](docs/screenshots/miyota-9075/caseback.webp) |
| **Secondo fuso orario** | **Regolazione delle lancette** |
| ![Gruppo ore con stella, lancetta delle 24 ore e comando della data](docs/screenshots/miyota-9075/zone.webp) | ![Meccanismo di corona con la corona tutta estratta](docs/screenshots/miyota-9075/keyless.webp) |

- **126 componenti**, 15 modalità e 18 lezioni con fonti e approssimazioni dichiarate.
- **La lancetta delle ore salta perché salta una stella.** Becco, stella, dito e denti della data si toccano sui contorni misurati; il programma non corregge nessuna lancetta.
- **Il movimento non si ferma mai** mentre si regola l'ora locale. La data segue la lancetta delle ore oltre la mezzanotte, avanti e indietro.
- **Ogni treno chiude esattamente** con i denti contati sulle tavole Miyota e sulle fotografie.
- **Quadrante originale** con scala interna delle 24 ore, metà diurna e notturna, e logo Horologium.
- È simulato solo il flyer. Il [nucleo condiviso](docs/it/CALIBRE_BEHAVIOURS.md) lascia spazio a un caller, che non esiste ancora.

Le [note tecniche](docs/it/calibres/miyota-9075/) riportano specifiche, ricostruzione e cinematica.
## Breguet 569

| Caratteristica | Valore |
| --- | --- |
| Tipo | Tourbillon a carica manuale con conoide e catena, visto dal lato quadrante; senza fermo dei secondi |
| Diametro | 36 mm (16 linee) |
| Spessore | 10,9 mm |
| Rubini | 43 |
| Frequenza | 18.000 alternanze all'ora (2,5 Hz) |
| Riserva di marcia | 50 ore (55 sulla pagina prodotto del costruttore) |
| Gabbia | Un giro al minuto, 16,7 mm di diametro misurati |

Non esiste un disegno pubblicato: il modello è una ricostruzione da fotografie, in scala sulla platina. Non ha legami con Breguet o con lo Swatch Group.

| Quadrante | Tourbillon |
| --- | --- |
| ![Quadrante decentrato, tourbillon, tamburo e conoide](docs/screenshots/breguet-569/dial.webp) | ![Gabbia con bilanciere, ancora e ruota di scappamento sopra la ruota fissa](docs/screenshots/breguet-569/tourbillon.webp) |
| **Conoide e catena** | **Dentro il conoide** |
| ![Catena fra il cono scanalato e il tamburo](docs/screenshots/breguet-569/fusee.webp) | ![Satellite fra albero di carica e grande ruota](docs/screenshots/breguet-569/differential.webp) |

- **177 componenti**, 17 modalità e 18 lezioni con fonti e approssimazioni dichiarate.
- **Il minuto della gabbia non è programmato.** Risulta dalla ruota fissa da 120, dal pignone di scappamento da 16 e dalle 18.000 alternanze.
- **Ogni maglia della catena conserva il suo posto** su cono e tamburo. L'angolo del cono deriva dagli ingranaggi e dalla catena, e i due concordano.
- **L'orologio cammina mentre lo si carica**, grazie al satellite dentro il cono. Una stella ferma la corona dopo sei giri.
- **Quadrante originale** con il logo Horologium.

Le [note tecniche](docs/it/calibres/breguet-569/) riportano specifiche, ricostruzione e cinematica. Il [nucleo del tourbillon](docs/it/TOURBILLON_MODULE.md) è condiviso e non appartiene a nessun calibro.

## IWC 79261

| Caratteristica | Valore |
| --- | --- |
| Tipo | Cronografo automatico con calendario perpetuo, anno a quattro cifre e luna |
| Base | Valjoux 7750, con il blocco del calendario progettato da Kurt Klaus |
| Frequenza | 28.800 alternanze all'ora (4 Hz) |
| Rubini | 39 |
| Riserva di marcia | 44 ore |
| Diametro e spessore | 30,0 e 9,2 mm nel modello; IWC non pubblica nessuno dei due |

Il calendario segue il brevetto del 1987, ormai scaduto, il cui disegno principale è in scala. Quello che non mostra è ricostruito e dichiarato. Il modello non ha legami con IWC.

| Quadrante | Blocco del calendario |
| --- | --- |
| ![Quadrante argento con lancette blu del calendario, rosse del cronografo, luna e anno](docs/screenshots/iwc-79261/dial.webp) | ![Leva, ruota della data, disco a gradini, luna e anelli dell'anno](docs/screenshots/iwc-79261/calendar.webp) |
| **Memoria dei mesi** | **Anno** |
| ![Leva con il tastatore sul disco dei 48 gradini](docs/screenshots/iwc-79261/months.webp) | ![Anelli degli anni e delle decine con il cursore dei secoli](docs/screenshots/iwc-79261/year.webp) |

- **183 componenti**, 24 modalità e 28 lezioni con fonti e approssimazioni dichiarate.
- **Nessun calendario nel programma.** La durata di un mese è la profondità di una tacca; mesi, anni e secoli sono denti che si prendono l'un l'altro. Concorda con il calendario vero in ogni giorno dal 1901 al 28 febbraio 2100.
- **Fa lo stesso errore dell'originale**: mostra il 29 febbraio 2100, un giorno che non esiste.
- **La corona muove tutto insieme**, un giorno alla volta e solo in avanti.
- **Il movimento è quello del 7750**, cronografo compreso, riusato e non copiato.
- **Quadrante originale** con il logo Horologium, a metà strada fra la luna e il centro.

Le [note tecniche](docs/it/calibres/iwc-79261/specifications.md) riportano specifiche, [fonti con le loro contraddizioni](docs/it/calibres/iwc-79261/sources.md) e [cinematica](docs/it/calibres/iwc-79261/kinematic-analysis.md). Il blocco del calendario è un modulo che non appartiene a nessun calibro.

## Omega 8800

| Caratteristica | Valore |
| --- | --- |
| Tipo | Automatico con secondi al centro e data a ore 6 |
| Scappamento | Co-Axial: un impulso diretto e uno indiretto |
| Frequenza | 25.200 alternanze l'ora (3,5 Hz) |
| Rubini | 35 (fonte secondaria) |
| Riserva di marcia | 55 ore |
| Diametro e spessore | 26 e 4,6 mm (fonti secondarie) |

**Omega non pubblica disegni né denti di questo movimento.** Bilanciere, ponti, rotore e alcuni rubini sono stati misurati sulle sue fotografie; il resto, lato quadrante e tutti gli ingranaggi compresi, è una ricostruzione che chiude sui dati pubblicati. Ogni pezzo dichiara quanto se ne sa. Il modello non ha alcun legame con Omega.

| Quadrante | Fondello |
| --- | --- |
| ![Quadrante in ceramica nera con onde, lancette scheletrate e data a ore 6](docs/screenshots/omega-8800/dial.webp) | ![Rotore con la fascia incassata, ponti con onde e bilanciere nero](docs/screenshots/omega-8800/caseback.webp) |
| **Scappamento Co-Axial** | **Laboratorio degli scappamenti** |
| ![Ruota con due corone, ancora con tre levate e disco](docs/screenshots/omega-8800/coaxial.webp) | ![Ancora svizzera e Co-Axial alla stessa fase](docs/screenshots/omega-8800/lab.webp) |

- **119 componenti**, 14 modalità, 15 lezioni e uno smontaggio in 19 fasi.
- **Lo scappamento è risolto dai suoi contatti**: riposi, cadute e i due impulsi seguono da che cosa tocca che cosa. È un [modulo a sé](docs/it/COAXIAL_MODULE.md), utilizzabile da altri calibri.
- **Regolato con l'inerzia**: quattro viti nel bilanciere, nessuna racchetta.
- **Quadrante originale** in ceramica nera con il logo Horologium.

Le [note tecniche](docs/it/calibres/omega-8800/specifications.md) riportano specifiche, [fonti e che cosa provano](docs/it/calibres/omega-8800/sources.md) e [cinematica](docs/it/calibres/omega-8800/kinematic-analysis.md).

## Architettura

Ogni calibro è un modulo con dati, motore, parti, modalità e lezioni propri, caricato quando serve. [Dichiara anche i suoi comportamenti](docs/it/CALIBRE_BEHAVIOURS.md): che cosa fa ogni posizione della corona, se il bilanciere si ferma, come termina la molla. Il codice condiviso conosce i calibri solo attraverso i contratti di `src/calibres/types.ts`.

La simulazione non dipende dal rendering e il codice condiviso non importa nulla da un singolo calibro: i test controllano entrambe le cose. Un calibro può essere costruito su un altro: il 79261 sul 7750. Alcuni file in `data/`, `geometry/`, `movement/` e `simulation/` rimandano soltanto ai moduli dell'NH35A, per i programmi che usano gli indirizzi precedenti.

```
src/
  landing/      pagina iniziale, senza Three.js, e le sue immagini
  routes.ts     indirizzi delle pagine
  calibres/     contratti, catalogo, registro e una cartella per calibro
    nh35a/      dati, simulazione, geometria e movimento dell'NH35A
    eta7750/    lo stesso per il 7750
    eta2824/    lo stesso per il 2824-2
    eta6497/    lo stesso per il 6497-1
    iwc79261/   costruito sul 7750, con il blocco di common/perpetual
    omega8800/  con lo scappamento di common/coaxial
    common/     base dei motori e strumenti di costruzione
  data/         tipi condivisi e logo
  simulation/   modelli condivisi dai motori, senza dipendenze da Three.js
  geometry/     generatori condivisi di ingranaggi, rubini, molle e piastre
  movement/     classe condivisa di una parte
  materials/    materiali PBR, texture procedurali, shader di sezione
  core/         renderer, scena, luci e camera
  interaction/  selezione, visibilità, esploso, etichette e visita guidata
  state/        stato dell'applicazione e contratto con l'interfaccia
  ui/           interfaccia in TypeScript e DOM
  i18n/ styles/
calibres/       modello della pagina di un calibro; la build ne crea una per ciascuno
public/         file copiati come sono, per esempio la pagina 404
tools/          immagini della pagina iniziale e controlli nel browser
tests/          test cinematici, geometrici e strutturali; validation/ scrive il report
docs/           documentazione tecnica e schermate
```

**Tecnologie:** TypeScript in modalità strict, Three.js su WebGL 2, Vite e Vitest. `polygon-clipping` esegue le operazioni booleane in 2D. Non ci sono framework per l'interfaccia né backend.

## Motore cinematico

I motori calcolano il moto, **non le forze**. Questa sezione riporta i numeri dell'NH35A; quelli del [7750](docs/it/calibres/eta-7750/kinematic-analysis.md), del [2824-2](docs/it/calibres/eta-2824-2/kinematic-analysis.md) e del [6497-1](docs/it/calibres/eta-6497-1/kinematic-analysis.md) sono nei rispettivi documenti.

- Un grafo degli ingranaggi ricava rapporti e versi di rotazione dal numero di denti.
- Lo scappamento è una macchina a stati analitica con otto fasi. La ruota da 15 denti avanza di 12° per alternanza, prima sul rubino e poi sul tallone del dente.
- Il treno dà 60 × 12 × 15 × 2 = 21.600 alternanze all'ora.
- I risultati non dipendono dal numero di fotogrammi.
- Oltre 2× bilanciere e ancora sono disegnati su un orologio visivo più lento, perché a schermo il loro moto reale ingannerebbe. Le sfere restano esatte.

| | Tutti i calibri |
| --- | --- |
| **Simulazione cinematica** | Rapporti, fasi, posizioni, messa all'ora, cambio della data, carica e conteggio della riserva |
| **Simulazione fisica** | Non inclusa: forze, coppie, attriti, urti, dinamica dei contatti, usura, temperatura ed errori di marcia (nei tre calibri ETA la marcia segue soltanto il regolatore) |

La descrizione completa è nel [modello meccanico](docs/it/MECHANICAL_MODEL.md).

## Uso in locale

Serve Node.js 20.19 o successivo della serie 20.x, oppure 22.12 o successivo.

```bash
git clone https://github.com/anSofts/horologium.git
cd horologium
npm ci
npm run dev
```

Poi apri http://localhost:5173, oppure http://localhost:5173/calibres/7750/ per un solo calibro. Dopo l'installazione l'applicazione non ha bisogno di internet.

| Comando | Scopo |
| --- | --- |
| `npm run dev` | Server di sviluppo |
| `npm run typecheck` | Controllo dei tipi |
| `npm test` | Test |
| `npm run build` | Controllo dei tipi e build di produzione in `dist/` |
| `npm run preview` | Server locale per la build di produzione |
| `npm run validate` | Validazione quantitativa, scrive il report |
| `npm run validate:pages` | Build, poi pagina iniziale e indirizzi in un Chrome locale |
| `npm run previews` | Disegna dai modelli le immagini della pagina iniziale, in un Chrome locale |

La build in `dist/` è un sito statico con percorsi relativi: può servirla qualsiasi server web statico, nella radice di un dominio o in una sottocartella. Ogni calibro ha una pagina reale: non servono regole di riscrittura. Per mostrare la pagina 404 del sito agli indirizzi sconosciuti, indicala al server, per esempio con `ErrorDocument 404 /horologium/404.html` su Apache.

## Privacy

Horologium funziona interamente nel tuo browser, sia sul sito sia nella copia locale. Non ha account, cookie, statistiche o tracciamento, e non salva né invia i tuoi dati. L'ora di sistema è letta sul dispositivo e non lo lascia mai.

## Compatibilità

Serve un browser con WebGL 2. Il layout si adatta a computer, tablet e telefono, con mouse o tocco.

Il responsabile del progetto ha provato l'applicazione su più dispositivi. Le verifiche registrate in [VALIDATION.md](docs/it/VALIDATION.md) riguardano Chromium su Apple M4 Pro; non esiste ancora una matrice formale di browser e dispositivi. Le segnalazioni sono benvenute.

## Fonti

- [TMI Technical Guide and Parts Catalogue, serie NH3](https://www.timemodule.com/upload/category/24/technical_guide/NH35_TG.pdf)
- [TMI Specification Sheet, NH35A](https://www.timemodule.com/upload/category/24/spec_sheet/NH35_SS.pdf)
- [TMI Parts List, NH35A](https://www.timemodule.com/upload/category/24/parts_list/NH35_PL.pdf)

Per il 7750:

- [Comunicazione tecnica ETA CT 7750, revisione 19](https://shopb2b.eta.ch/technicaldocuments/index/pdf/id/2081/)
- [Brevetto US 3,890,779](https://patents.google.com/patent/US3890779A/en), Valjoux SA, 1975 (scaduto)
- [Elenco completo](docs/it/calibres/eta-7750/sources.md)

Per il 2824-2:

- [Comunicazione tecnica ETA CT 2824-2, revisione 25](https://portal.eta.ch/fr/technicaldocuments/index/pdf/id/1884/)
- [Informazioni di fabbricazione ETA IH 2824-2, revisione 10](https://www.awci.com/wp-content/uploads/2024/08/ETA_2824-2_MANUF_2010_FDE.pdf)
- [Elenco completo](docs/it/calibres/eta-2824-2/specifications.md#fonti)

Per il 6497-1:

- [Comunicazione tecnica ETA CT 6497-1, revisione 13](https://portal.eta.ch/fr/technicaldocuments/index/pdf/id/1631/)
- [Informazioni di fabbricazione ETA IH 6497-1, revisione 04](https://atelierhorlogerie.com/wp-content/uploads/2013/04/eta6497manufacture.pdf)
- [Elenco completo](docs/it/calibres/eta-6497-1/specifications.md)

I documenti sono collegati, non ridistribuiti. Note tecniche dettagliate:

- [Modello meccanico](docs/it/MECHANICAL_MODEL.md)
- [Che cosa dichiara un calibro](docs/it/CALIBRE_BEHAVIOURS.md)
- [Quadranti, movimenti e casse](docs/it/DISPLAYS.md)
- [Interventi successivi sul motore](docs/it/ENGINE_FOLLOW_UPS.md)
- [Accuratezza e gradi di affidabilità](docs/it/ACCURACY.md)
- [Fonti](docs/it/SOURCES.md)
- [Verifiche](docs/it/VALIDATION.md)
- 7750: [specifiche](docs/it/calibres/eta-7750/specifications.md), [componenti](docs/it/calibres/eta-7750/component-inventory.md), [geometria](docs/it/calibres/eta-7750/geometry-reconstruction.md), [cinematica](docs/it/calibres/eta-7750/kinematic-analysis.md), [cronografo](docs/it/calibres/eta-7750/chronograph-state-machine.md), [ipotesi](docs/it/calibres/eta-7750/assumptions.md), [validazione](docs/it/calibres/eta-7750/validation-plan.md)
- 2824-2: [specifiche](docs/it/calibres/eta-2824-2/specifications.md), [geometria](docs/it/calibres/eta-2824-2/geometry-reconstruction.md), [cinematica](docs/it/calibres/eta-2824-2/kinematic-analysis.md), [ipotesi e validazione](docs/it/calibres/eta-2824-2/assumptions-and-validation.md)
- 6497-1: [specifiche](docs/it/calibres/eta-6497-1/specifications.md), [geometria](docs/it/calibres/eta-6497-1/geometry-reconstruction.md), [cinematica](docs/it/calibres/eta-6497-1/kinematic-analysis.md)
- 9075: [specifiche](docs/it/calibres/miyota-9075/specifications.md), [geometria](docs/it/calibres/miyota-9075/geometry-reconstruction.md), [cinematica](docs/it/calibres/miyota-9075/kinematic-analysis.md)
- 569: [specifiche](docs/it/calibres/breguet-569/specifications.md), [geometria](docs/it/calibres/breguet-569/geometry-reconstruction.md), [cinematica](docs/it/calibres/breguet-569/kinematic-analysis.md)
- 79261: [specifiche](docs/it/calibres/iwc-79261/specifications.md), [fonti](docs/it/calibres/iwc-79261/sources.md), [cinematica](docs/it/calibres/iwc-79261/kinematic-analysis.md)
- 8800: [specifiche](docs/it/calibres/omega-8800/specifications.md), [fonti](docs/it/calibres/omega-8800/sources.md), [cinematica](docs/it/calibres/omega-8800/kinematic-analysis.md), [modulo co-assiale](docs/it/COAXIAL_MODULE.md)

## Limiti

- I modelli non sono adatti alla fabbricazione o alla riparazione.
- 7750: i profili di platina, ponti e leve sono semplificati, e alcuni pignoni nascosti della carica sono stimati. Le leve del cronografo seguono il brevetto del 1975 e differiscono nei dettagli dai pezzi prodotti oggi.
- 6497-1: diverse altezze interne, l'estremità agganciata della molla e i 35 giri di corona della carica completa sono ricostruiti o stimati.
- 9075: altezze interne, corsa dell'albero, viti e spire della spirale sono stimate; il verso della corona in B e C è dedotto.
- 569: tutto è misurato su fotografie. Altezze interne, interno di tamburo e conoide, diversi pignoni, angolo di levata e ampiezza sono ricostruiti o stimati. La gravità non è simulata.
- 2824-2: alcuni denti del modulo automatico possono sbagliare di uno, e i pezzi nascosti nei disegni sono ipotizzati.
- 79261: spessore del blocco calendario, il suo comando dal movimento, denti del ruotismo della luna e forme nascoste nel brevetto sono ricostruiti o stimati. Che cosa IWC abbia cambiato nel 7750 non è pubblicato.
- 8800: non esistono denti pubblicati, esplosi o immagini del lato quadrante. Tutti gli ingranaggi, il lato quadrante e quasi tutti i livelli sono ricostruiti; gli assi visti nelle fotografie hanno una scala incerta di circa l'8 %.
- Non sono stati trovati numeri di denti ufficiali. Sono ricostruiti dai disegni o stimati dai vincoli cinematici.
- Quasi tutte le altezze interne e gli spessori sono stimati.
- Il numero di date per giro di corona è stimato.
- La riserva di carica cala in modo uniforme, e l'ampiezza non deriva dalla coppia.
- Quadrante, sfere, corona e pulsanti sono dimostrativi e non appartengono ai movimenti.

## Roadmap

La roadmap è indicativa, senza date né impegni.

- Rifinitura del 7750: i contatti delle leve ancora elencati nella sua documentazione
- Altre dimostrazioni didattiche
- Confronto fra architetture meccaniche diverse
- Miglioramento graduale della fedeltà geometrica

## Contribuire

Correzioni, misure, traduzioni e codice sono benvenuti. Leggi prima [CONTRIBUTING.it.md](CONTRIBUTING.it.md). Le modifiche sono elencate in [CHANGELOG.it.md](CHANGELOG.it.md).

## Licenza

Copyright (C) 2026 Anthony Alessio Tralongo. Dalla versione 2.3.0 il codice originale è distribuito con la [GNU Affero General Public License, versione 3](LICENSE): puoi usarlo, studiarlo, modificarlo e condividerlo, e chi distribuisce una versione modificata, o la fa usare ad altri attraverso una rete, deve offrirne il codice sorgente con la stessa licenza. Il codice pubblicato prima di questo cambio resta disponibile con licenza MIT. Le dipendenze e i materiali citati mantengono i propri termini, descritti in [THIRD_PARTY_NOTICES.it.md](THIRD_PARTY_NOTICES.it.md).
