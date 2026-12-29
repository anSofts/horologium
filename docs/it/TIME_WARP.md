# Time Warp: tempo accelerato

[English](../TIME_WARP.md) | **Italiano**

Ogni calibro può andare più veloce del tempo reale: 2×, 10×, 60×, 600×, 3600× e 86400×. All’ultima velocità un secondo davanti allo schermo è un giorno dell’orologio. Il codice è nel motore comune; nessun calibro ne ha una versione propria.

## Tre tempi

| | Che cos’è | Dove |
|---|---|---|
| **Tempo reale** | I secondi che passano davanti allo schermo, dall’orologio monotòno del browser | `main.ts`, `frameTime` |
| **Tempo simulato** | Il tempo reale moltiplicato per la velocità, finché il movimento cammina | `SimulationClock`, `simulated` nel motore |
| **Fotogrammi** | Quante volte lo stato viene disegnato. Dividono soltanto il tempo in pezzi | `App.frame` |

Lo stato finale non dipende da come il tempo è stato diviso. Scappamento, ruotismi, sfere, calendario e riserva sono funzioni del tempo di marcia: il motore li calcola alla fine del fotogramma e non percorre ogni alternanza. Ciò che accade nel mezzo e lascia una traccia, come una mezzanotte o l’innesto di un contatore, viene trovato al suo posto.

## Che cosa resta in tempo reale

- **Corona e rotore.** Una mano non diventa più veloce. Mentre l’orologio percorre un giorno al secondo, la carica a mano non può tenergli testa. L’oscillazione del rotore libero è un modello qualitativo, calcolato a passi che dipendono dal fotogramma.
- **Leve.** Le leve del cronografo e del meccanismo di corona mantengono il loro passo. Nel decimo di secondo di una pressione, a 86400×, l’orologio cammina per più di due ore.
- **Il bilanciere sullo schermo.** Oltre 2× nessuno schermo può mostrare ogni alternanza: bilanciere e ancora seguono un orologio visivo. Ad alta velocità anche ruote e sfere rapide compiono più di un giro fra due immagini, perciò possono sembrare ferme o girare all’indietro. Le loro posizioni sono giuste.

## Cambio di velocità

Cambia solo il moltiplicatore: sfere, calendario, riserva e cronografo proseguono da dove sono. Le sfere accelerate non seguono più l’orologio del dispositivo. Tornate a 1× proseguono dall’ora che segnano; solo **Ora di sistema** le riporta al dispositivo.

## Fotogrammi persi

Un fotogramma accelerato vale fino a 0,25 s di tempo reale: un computer lento non perde nulla fino a quattro fotogrammi al secondo. Oltre, la pagina era sospesa e il resto non viene simulato: una scheda nascosta per un’ora non torna dieci anni dopo. A 1× e al di sotto non è cambiato nulla.

## La riserva

Con la sua molla un movimento si ferma alla fine della riserva, nello stesso istante qualunque siano velocità e fotogrammi. A 86400× una carica completa dura circa due secondi. L’avviso e lo stato nella barra del titolo dicono che la riserva è esaurita, e il tempo simulato si ferma con il movimento.

**Energia continua** è una modalità distinta, per dimostrazione. Il movimento cammina senza usare la molla, anche se è scarica; nessun orologio reale lo fa. È spenta all’inizio, dopo un azzeramento, dopo un cambio di calibro e in ogni lezione. Finché è accesa lo dicono la barra e il pannello della riserva di carica, anche a 1×. L’ampiezza del bilanciere resta quella che corrisponde allo stato della molla. Nel Breguet 569 il cono e la catena stanno fermi mentre la grande ruota gira: in questa modalità gli angoli del conoide non concordano fra loro.

## Regole per un calibro

1. Sfere e calendario si calcolano dal tempo di marcia in `write()`, mai aggiungendo un poco a ogni fotogramma.
2. Gli organi discreti mossi dalla stessa grandezza usano `EventTrain` (`src/simulation/events.ts`): gli eventi passano uno alla volta, in ordine, anche quando un fotogramma ne contiene molti.
3. `ranFor(seconds, leverTime)` riceve il tempo in cui il treno ha davvero camminato e, a parte, il tempo reale delle leve. Una sola chiamata può contenere ore: 1440 s in un fotogramma a 60 al secondo, 21600 s nel fotogramma più lungo, giorni dopo una pagina sospesa.
4. Se qualcosa muove il treno lo dice `energy.powered`, non `energy.energy > 0`.
5. La riserva si consuma solo con `energy.consume`.

## Precisione

Misurata da `tests/time-warp.test.ts` con passi di un quarto di giorno, sui otto calibri: le sfere sbagliano al massimo di 0,12 microsecondi dopo 10 anni e di 1 microsecondo dopo 100. Sono arrotondamenti dei numeri, non l’errore di un orologio reale: la marcia è quella del modello.

Nel cronografo del 7750 il momento in cui un contatore parte o si ferma non dipende dai fotogrammi oltre 60×. Fino a 60× le leve si muovono in passi di 2 ms, che contengono meno di un’alternanza: il tempo misurato può cambiare di meno di un ottavo di secondo con la frequenza dei fotogrammi.

Se la riserva finisce nello stesso fotogramma in cui un pulsante muove le leve, il tempo percorso in quel fotogramma è distribuito in modo uniforme.

Un fotogramma costa quasi lo stesso a 86400× e a 1×: da 1,0 a 1,2 volte nel motore (`tests/performance`).
