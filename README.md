# Vocabulary – Vokabeltrainer

Eine schlichte Vokabel-App im Dark-Mode mit Englisch/Deutsch und Spanisch/Deutsch.

## Funktionen

- Zwischen Englisch und Spanisch wechseln
- Vokabeln hinzufügen, bearbeiten und löschen
- Suche in der Vokabelliste
- Abfrage ab einer bestimmten Vokabel oder ab Listenanfang
- Deutsche Bedeutung anzeigen und die Fremdsprachen-Übersetzung aufdecken
- Automatische Speicherung im Browser mit `localStorage`

## Lokal starten

Du benötigst Node.js (empfohlen: aktuelle LTS-Version).

```bash
npm install
npm run dev
```

Anschließend die im Terminal angezeigte lokale Adresse im Browser öffnen.

## Für GitHub hochladen

1. Entpacke das ZIP.
2. Erstelle auf GitHub ein neues Repository.
3. Lade den Inhalt dieses Ordners in das Repository hoch (nicht den übergeordneten ZIP-Ordner).
4. Für eine öffentliche Website kannst du unter **Settings → Pages** einen passenden Build-/Deployment-Workflow einrichten. Alternativ lässt sich das Projekt z. B. über Vercel oder Netlify veröffentlichen.

## Speicherung

Die Vokabeln werden im `localStorage` des jeweiligen Browsers gespeichert. Sie bleiben nach einem Neuladen erhalten, werden aber nicht automatisch zwischen Geräten synchronisiert. Vor dem Löschen der Browserdaten sollte eine Sicherung erfolgen.
