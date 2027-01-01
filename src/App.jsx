
import { useMemo, useState } from "react";
import {
  Plus, Pencil, Trash2, GraduationCap, Eye, EyeOff,
  ArrowRight, Moon, Search, X, BookOpen
} from "lucide-react";

const starter = [
  { id: 1, en: "apple", es: "manzana", de: "Apfel" },
  { id: 2, en: "house", es: "casa", de: "Haus" },
  { id: 3, en: "beautiful", es: "hermoso", de: "schön" },
  { id: 4, en: "to learn", es: "aprender", de: "lernen" },
  { id: 5, en: "friend", es: "amigo", de: "Freund" }
];

export default function App() {
  const [words, setWords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vocabulary-words")) ?? starter;
    } catch {
      return starter;
    }
  });

  const [language, setLanguage] = useState("en");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ en: "", es: "", de: "" });
  const [quiz, setQuiz] = useState(null);
  const [revealed, setRevealed] = useState(false);

  function save(next) {
    setWords(next);
    localStorage.setItem("vocabulary-words", JSON.stringify(next));
  }

  function addWord() {
    setForm({ en: "", es: "", de: "" });
    setModal({ type: "new" });
  }

  function editWord(word) {
    setForm({ en: word.en, es: word.es, de: word.de });
    setModal({ type: "edit", id: word.id });
  }

  function submitWord(e) {
    e.preventDefault();

    const clean = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v.trim()])
    );

    if (!clean.en || !clean.es || !clean.de) return;

    if (modal.type === "new") {
      save([...words, { id: Date.now(), ...clean }]);
    } else {
      save(words.map(w =>
        w.id === modal.id ? { ...w, ...clean } : w
      ));
    }

    setModal(null);
  }

  function startQuiz(from = 0) {
    const list = words.slice(from);
    if (!list.length) return;

    setQuiz({ list, index: 0 });
    setRevealed(false);
  }

  function nextCard() {
    if (quiz.index + 1 >= quiz.list.length) {
      setQuiz(null);
    } else {
      setQuiz({ ...quiz, index: quiz.index + 1 });
    }

    setRevealed(false);
  }

  const filtered = useMemo(() =>
    words
      .map((word, index) => ({ ...word, index }))
      .filter(w =>
        `${w[language]} ${w.de}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [words, language, search]
  );

  const active = quiz?.list[quiz.index];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <div className="brand">VOCABULARY</div>
          <div className="eyebrow">
            DEIN PERSÖNLICHER VOKABELTRAINER
          </div>
        </div>
        <span className="status"><i /> Bereit</span>
      </header>

      <section className="language-panel">
        <div className="section-label">SPRACHE AUSWÄHLEN</div>
        <div className="language-switch">
          <button
            className={language === "en" ? "selected" : ""}
            onClick={() => setLanguage("en")}
          >
            🇬🇧 Englisch
          </button>
          <button
            className={language === "es" ? "selected" : ""}
            onClick={() => setLanguage("es")}
          >
            🇪🇸 Spanisch
          </button>
        </div>
        <p>Deutsch bleibt die gemeinsame Übersetzung.</p>
      </section>

      <section className="stats">
        <div className="stat">
          <span>VOKABELN</span>
          <strong>{words.length}</strong>
        </div>
        <div className="stat">
          <span>SPRACHE</span>
          <strong>{language === "en" ? "Englisch" : "Spanisch"}</strong>
        </div>
      </section>

      {!quiz ? (
        <>
          <div className="list-heading">
            <h1>Vokabelliste</h1>
            <button className="primary" onClick={addWord}>
              <Plus size={17} /> Hinzufügen
            </button>
          </div>

          <label className="search">
            <Search size={17} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Vokabel suchen..."
            />
          </label>

          <section className="table-wrap">
            <div className="table-head">
              <span>{language === "en" ? "ENGLISCH" : "SPANISCH"}</span>
              <span>DEUTSCH</span>
              <span className="actions-head">AKTIONEN</span>
            </div>

            {filtered.length ? filtered.map(word => (
              <div className="word-row" key={word.id}>
                <strong>{word[language]}</strong>
                <span>{word.de}</span>

                <div className="row-actions">
                  <button
                    className="small outline"
                    onClick={() => startQuiz(word.index)}
                  >
                    <BookOpen size={14} /> Ab hier lernen
                  </button>

                  <button
                    className="icon-btn"
                    title="Bearbeiten"
                    onClick={() => editWord(word)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="icon-btn danger"
                    title="Löschen"
                    onClick={() => {
                      if (window.confirm(
                        `„${word[language]}“ wirklich löschen?`
                      )) {
                        save(words.filter(w => w.id !== word.id));
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="empty">Keine Vokabeln gefunden.</div>
            )}
          </section>

          <button
            className="primary full"
            disabled={!words.length}
            onClick={() => startQuiz(0)}
          >
            <GraduationCap size={18} />
            Vokabelabfrage starten
          </button>
        </>
      ) : (
        <section className="quiz">
          <div className="quiz-heading">
            <h1>Vokabelabfrage</h1>
            <span>{quiz.index + 1} / {quiz.list.length}</span>
          </div>

          <div className="progress">
            <div style={{
              width: `${((quiz.index + 1) / quiz.list.length) * 100}%`
            }} />
          </div>

          <button
            className="flashcard"
            onClick={() => setRevealed(v => !v)}
          >
            <span className="section-label">
              DEUTSCHE ÜBERSETZUNG
            </span>

            <strong>{active.de}</strong>

            {revealed ? (
              <>
                <div className="card-divider" />
                <span className="section-label">
                  {language === "en" ? "ENGLISCH" : "SPANISCH"}
                </span>
                <strong>{active[language]}</strong>
              </>
            ) : (
              <span className="hint">
                Tippe auf die Karte, um die Lösung zu sehen.
              </span>
            )}

            <span className="reveal-button">
              {revealed ? <EyeOff size={17} /> : <Eye size={17} />}
              {revealed ? "Lösung verbergen" : "Lösung anzeigen"}
            </span>
          </button>

          <div className="quiz-actions">
            <button
              className="secondary"
              onClick={() => {
                setQuiz(null);
                setRevealed(false);
              }}
            >
              Abbrechen
            </button>

            <button
              className="primary"
              disabled={!revealed}
              onClick={nextCard}
            >
              {quiz.index === quiz.list.length - 1
                ? "Fertig"
                : "Weiter"}
              <ArrowRight size={16} />
            </button>
          </div>

          <p className="quiz-note">
            Überlege zuerst die deutsche Bedeutung und decke
            dann die Übersetzung auf.
          </p>
        </section>
      )}

      <footer>
        <Moon size={14} />
        MINIMALISTISCH · DARK MODE · VOCABULARY
      </footer>

      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <form className="modal" onSubmit={submitWord}>
            <div className="modal-title">
              <h2>
                {modal.type === "new"
                  ? "Neue Vokabel"
                  : "Vokabel bearbeiten"}
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModal(null)}
              >
                <X size={18} />
              </button>
            </div>

            <label>
              Englisches Wort
              <input
                autoFocus
                value={form.en}
                onChange={e =>
                  setForm({ ...form, en: e.target.value })
                }
                placeholder="z. B. apple"
                required
              />
            </label>

            <label>
              Spanisches Wort
              <input
                value={form.es}
                onChange={e =>
                  setForm({ ...form, es: e.target.value })
                }
                placeholder="z. B. manzana"
                required
              />
            </label>

            <label>
              Deutsches Wort
              <input
                value={form.de}
                onChange={e =>
                  setForm({ ...form, de: e.target.value })
                }
                placeholder="z. B. Apfel"
                required
              />
            </label>

            <p className="modal-hint">
              Beide Fremdsprachen werden gespeichert,
              damit du jederzeit wechseln kannst.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setModal(null)}
              >
                Abbrechen
              </button>
              <button className="primary" type="submit">
                Speichern
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
