# ver185 — preventivi Excel INVENTATI per collaudo/uso-ver185.cjs (nessun dato vero).
# 1) «ats.xlsx»: come un piano economico di ATS, con un foglio di legenda davanti, intestazione su due righe, colonne per partner
#    (fra cui «SPAZIO IREOS» con Quota cof. / Quota PN / Totale), righe di altri partner, righe a zero e riepiloghi dopo «B. COSTI INDIRETTI».
# 2) «semplice.xlsx»: un solo ente, colonne Descrizione / Unità di misura / Quantità / Costo unitario / Totale / Quota cof.
# 3) «vuoto.xlsx»: nessuna intestazione riconoscibile.
#   python3 collaudo/genera-preventivo-prova.py <cartella>
import sys, os, openpyxl
out = sys.argv[1] if len(sys.argv) > 1 else 'collaudo/out'
os.makedirs(out, exist_ok=True)

wb = openpyxl.Workbook(); lg = wb.active; lg.title = 'Legenda'
lg.append(['MACROTIPOLOGIA', 'TIPOLOGIA', 'DESCRIZIONE']); lg.append(['Preparazione', 'Costo per il personale interno', 'es. coordinamento'])
ws = wb.create_sheet('PEF prova')
ws.append([]); ws.append(['ENTE INVENTATO']); ws.append(['Codice progetto: PROVA-1']); ws.append(['PIANO ECONOMICO'])
h5 = ['MACROTIPOLOGIA DI SPESA', 'TIPOLOGIA DI SPESA', 'TIPOLOGIA DI SPESA', None, 'UNITÀ DI MISURA', 'QUANTITÀ ', 'COSTO UNITARIO', 'TOTALE  ',
      'ALFA COOP', None, None, 'SPAZIO IREOS', None, None, 'BETA ODV', None, None]
h6 = [None, None, None, 'Descrizione', None, None, None, None] + ['Quota cof.', 'Quota PN Metro', 'Totale'] * 3
ws.append(h5); ws.append(h6); ws.append(['A. COSTI DIRETTI', 'MACROVOCE', 'VOCE'])
def riga(macro, tip, descr, um, q, cu, tot, alfa=(0, 0, 0), ir=(0, 0, 0), beta=(0, 0, 0)):
    ws.append([macro, tip, tip, descr, um, q, cu, tot, *alfa, *ir, *beta])
riga('REALIZZAZIONE', 'Costo per il personale interno', 'Educatore di prova', 'Ore', 200, 24.5, 4900, ir=(700, 4200, 4900))
riga(None, 'Costo per il personale interno', 'Coordinatore di prova', 'Ore', 100, 30, 3000, alfa=(0, 3000, 3000))
riga(None, 'Costo per il Personale esterno', 'Esperto di prova', 'Ore', 40, 25.64, 1025.6, ir=(102.56, 923.04, 1025.6))
riga(None, 'Costo per il Personale esterno', 'Operatore condiviso', 'Ore', 100, 20, 2000, alfa=(0, 1000, 1000), ir=(50, 950, 1000))
riga(None, 'Spese legali e Spese Bancarie', 'Fideiussione', 'Unità', 2, 500, 1000, beta=(0, 1000, 1000))
riga(None, 'Spese di viaggio', None, None, 0, 0, 0)
riga(None, 'Acquisto beni', 'Materiale per laboratori', None, None, None, 1500, ir=(0, 1500, 1500))
riga(None, 'Acquisto servizi', 'Servizio di trasporto', None, None, None, 8000, ir=(0, 8000, 8000))
riga(None, 'Canoni di locazione immobili', 0, 0, 0, 0, 0)
ws.append(['B. COSTI INDIRETTI', None, None, None, None, None, None, 99999, 0, 0, 0, 852.56, 15573.04, 16425.6])
ws.append(['B. COSTI INDIRETTI', 'A. COSTI DIRETTI', None, None, None, None, None, 5000, 0, 0, 0, 100, 900, 1000])
wb.save(os.path.join(out, 'ats.xlsx'))

wb = openpyxl.Workbook(); ws = wb.active; ws.title = 'Preventivo'
ws.append(['Preventivo inventato']); ws.append([])
ws.append(['Descrizione', 'Unità di misura', 'Quantità', 'Costo unitario', 'Totale', 'Quota cof.'])
ws.append(['Animatore di prova', 'ore', 120, '22,50', 2700, 270])
ws.append(['Affitto sala', 'mesi', 10, 150, 1500, 0])
ws.append(['Totale', None, None, None, 4200, 270])
wb.save(os.path.join(out, 'semplice.xlsx'))

wb = openpyxl.Workbook(); ws = wb.active; ws.append(['Nome', 'Cognome']); ws.append(['Mario', 'Prova'])
wb.save(os.path.join(out, 'vuoto.xlsx'))
print('ok', out)
