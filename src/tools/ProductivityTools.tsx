import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { Language, ToolId } from '../types';
import { translations } from '../i18n/translations';
import { downloadBlob, playChime } from '../utils/fileHelpers';

interface ProductivityToolsProps {
  toolId: ToolId;
  lang: Language;
  onAction: (summary: string) => void;
}

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
}

interface NoteItem {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
}

interface IdeaItem {
  id: string;
  text: string;
  stage: 'new' | 'active' | 'done';
}

const KEYS = {
  todos: 'everytool_todos',
  notes: 'everytool_notes',
  ideas: 'everytool_ideas',
  pomo: 'everytool_pomodoro_count',
};

function loadValidated<T>(key: string, fallback: T, check: (val: unknown) => val is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return check(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const isTodoArray = (val: unknown): val is TodoItem[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as TodoItem).id === 'string' &&
      typeof (item as TodoItem).text === 'string' &&
      typeof (item as TodoItem).done === 'boolean' &&
      ['low', 'medium', 'high'].includes((item as TodoItem).priority)
  );

const isNoteArray = (val: unknown): val is NoteItem[] =>
  Array.isArray(val) &&
  val.length > 0 &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as NoteItem).id === 'string' &&
      typeof (item as NoteItem).title === 'string' &&
      typeof (item as NoteItem).body === 'string' &&
      typeof (item as NoteItem).updatedAt === 'number'
  );

const isIdeaArray = (val: unknown): val is IdeaItem[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as IdeaItem).id === 'string' &&
      typeof (item as IdeaItem).text === 'string' &&
      ['new', 'active', 'done'].includes((item as IdeaItem).stage)
  );

const isSafeCount = (val: unknown): val is number =>
  typeof val === 'number' && Number.isFinite(val) && val >= 0;

export const ProductivityTools: React.FC<ProductivityToolsProps> = ({
  toolId,
  lang,
  onAction,
}) => {
  const t = translations[lang].common;
  const onActionRef = useRef(onAction);
  onActionRef.current = onAction;
  const [copied, setCopied] = useState(false);

  // Todos
  const [todos, setTodos] = useState<TodoItem[]>(() => loadValidated(KEYS.todos, [], isTodoArray));
  const [todoInput, setTodoInput] = useState('');
  const [todoPriority, setTodoPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [todoFilter, setTodoFilter] = useState<'all' | 'active' | 'done'>('all');

  // Notes
  const [notes, setNotes] = useState<NoteItem[]>(() =>
    loadValidated(
      KEYS.notes,
      [
        {
          id: 'welcome-note',
          title: lang === 'es' ? 'Nota rápida' : 'Quick Note',
          body: '',
          updatedAt: Date.now(),
        },
      ],
      isNoteArray
    )
  );
  const [activeNoteId, setActiveNoteId] = useState<string>(() => notes[0]?.id || 'welcome-note');

  // List Generator
  const [listRaw, setListRaw] = useState('Leche\nPan\nCafé\nManzanas\nPan');
  const [listOut, setListOut] = useState('');

  // Idea Organizer
  const [ideas, setIdeas] = useState<IdeaItem[]>(() => loadValidated(KEYS.ideas, [], isIdeaArray));
  const [ideaInput, setIdeaInput] = useState('');

  // Pomodoro
  const [pomoMode, setPomoMode] = useState<'focus' | 'short' | 'long'>('focus');
  const [pomoLeft, setPomoLeft] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoCount, setPomoCount] = useState<number>(() =>
    loadValidated(KEYS.pomo, 0, isSafeCount)
  );

  useEffect(() => {
    localStorage.setItem(KEYS.todos, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(KEYS.ideas, JSON.stringify(ideas));
  }, [ideas]);

  useEffect(() => {
    localStorage.setItem(KEYS.pomo, JSON.stringify(pomoCount));
  }, [pomoCount]);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = setInterval(() => {
      setPomoLeft((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          playChime();
          if (pomoMode === 'focus') {
            setPomoCount((c) => c + 1);
            onActionRef.current('Pomodoro focus completed');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [pomoRunning, pomoMode]);

  if (toolId === 'prod-todo') {
    const addTodo = (e: React.FormEvent) => {
      e.preventDefault();
      if (!todoInput.trim()) return;
      const item: TodoItem = {
        id: `${Date.now()}`,
        text: todoInput.trim(),
        done: false,
        priority: todoPriority,
      };
      setTodos((prev) => [item, ...prev]);
      setTodoInput('');
      onAction(`Added task: ${item.text}`);
    };

    const filtered = todos.filter((item) =>
      todoFilter === 'all' ? true : todoFilter === 'active' ? !item.done : item.done
    );

    return (
      <div className="space-y-4">
        <form onSubmit={addTodo} className="flex gap-2">
          <input
            type="text"
            value={todoInput}
            onChange={(e) => setTodoInput(e.target.value)}
            placeholder={lang === 'es' ? 'Nueva tarea...' : 'New task...'}
            className="flex-1 min-h-[46px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-3.5 text-sm text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
          />
          <select
            value={todoPriority}
            onChange={(e) => setTodoPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="min-h-[46px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-2.5 text-xs font-medium text-[#242336] dark:text-white"
          >
            <option value="high">{lang === 'es' ? 'Alta' : 'High'}</option>
            <option value="medium">{lang === 'es' ? 'Media' : 'Med'}</option>
            <option value="low">{lang === 'es' ? 'Baja' : 'Low'}</option>
          </select>
          <button
            type="submit"
            className="min-h-[46px] min-w-[46px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white flex items-center justify-center transition-colors"
            aria-label="Add task"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
            {(
              [
                { id: 'all', label: lang === 'es' ? 'Todas' : 'All' },
                { id: 'active', label: lang === 'es' ? 'Pendientes' : 'Active' },
                { id: 'done', label: lang === 'es' ? 'Hechas' : 'Done' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTodoFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                  todoFilter === f.id
                    ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                    : 'text-[#626477] dark:text-[#C4C4D0]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {todos.some((x) => x.done) && (
            <button
              type="button"
              onClick={() => setTodos((prev) => prev.filter((x) => !x.done))}
              className="text-xs text-[#D64A2E] dark:text-[#FF8066] hover:underline"
            >
              {lang === 'es' ? 'Limpiar hechas' : 'Clear done'}
            </button>
          )}
        </div>

        <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] divide-y divide-[#E5E7F0]/70 dark:divide-[#2D2D38]">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-xs text-[#626477] dark:text-[#C4C4D0]">
              {lang === 'es' ? 'No hay tareas en esta vista.' : 'No tasks in this view.'}
            </p>
          ) : (
            filtered.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setTodos((prev) =>
                      prev.map((x) => (x.id === item.id ? { ...x, done: !x.done } : x))
                    )
                  }
                  className="flex items-center gap-3 flex-1 min-w-0 text-left min-h-[40px]"
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      item.done
                        ? 'bg-[#43C6B7] border-[#43C6B7] dark:bg-[#5EEAD4] dark:border-[#5EEAD4] text-[#242336]'
                        : 'border-[#E5E7F0] dark:border-[#2D2D38]'
                    }`}
                  >
                    {item.done && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm truncate ${item.done ? 'line-through text-[#626477] dark:text-[#C4C4D0]' : 'text-[#242336] dark:text-white'}`}>
                      {item.text}
                    </p>
                    <p className="text-[11px] text-[#626477] dark:text-[#C4C4D0]">
                      {item.priority === 'high'
                        ? lang === 'es'
                          ? 'Prioridad alta'
                          : 'High priority'
                        : item.priority === 'medium'
                        ? lang === 'es'
                          ? 'Prioridad media'
                          : 'Medium priority'
                        : lang === 'es'
                        ? 'Prioridad baja'
                        : 'Low priority'}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setTodos((prev) => prev.filter((x) => x.id !== item.id))}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#D64A2E] dark:text-[#FF8066]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (toolId === 'prod-notes') {
    const active = notes.find((n) => n.id === activeNoteId) || notes[0];
    const addNote = () => {
      const id = `${Date.now()}`;
      const next: NoteItem = {
        id,
        title: `${lang === 'es' ? 'Nota' : 'Note'} ${notes.length + 1}`,
        body: '',
        updatedAt: Date.now(),
      };
      setNotes((prev) => [next, ...prev]);
      setActiveNoteId(id);
    };

    const updateActive = (patch: Partial<NoteItem>) => {
      if (!active) return;
      setNotes((prev) =>
        prev.map((n) => (n.id === active.id ? { ...n, ...patch, updatedAt: Date.now() } : n))
      );
    };

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={addNote}
            className="min-h-[40px] px-3 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'es' ? 'Nueva' : 'New'}</span>
          </button>
          {notes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveNoteId(n.id)}
              className={`min-h-[40px] px-3 rounded-xl text-xs font-medium border shrink-0 max-w-[160px] truncate transition-colors ${
                active?.id === n.id
                  ? 'border-[#7652D6] bg-[#7652D6]/10 dark:bg-[#A78BFA]/15 text-[#7652D6] dark:text-[#A78BFA]'
                  : 'border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-[#C4C4D0]'
              }`}
            >
              {n.title || (lang === 'es' ? 'Sin título' : 'Untitled')}
            </button>
          ))}
        </div>

        {active && (
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
            <input
              type="text"
              value={active.title}
              onChange={(e) => updateActive({ title: e.target.value })}
              placeholder={lang === 'es' ? 'Título de la nota' : 'Note title'}
              className="w-full text-base font-semibold text-[#242336] dark:text-white bg-transparent border-b border-[#E5E7F0]/70 dark:border-[#2D2D38] pb-2 focus:outline-none"
            />
            <textarea
              rows={8}
              value={active.body}
              onChange={(e) => updateActive({ body: e.target.value })}
              placeholder={lang === 'es' ? 'Escribe tus apuntes aquí (guardado automático)...' : 'Write your notes here (auto-saved)...'}
              className="w-full text-sm leading-relaxed text-[#242336] dark:text-white bg-transparent focus:outline-none resize-y"
            />
            <div className="flex items-center justify-between pt-2 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38]">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      new Blob([`# ${active.title}\n\n${active.body}`], { type: 'text/markdown' }),
                      `${active.title || 'note'}.md`
                    )
                  }
                  className="min-h-[38px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Markdown</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(active.body);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="min-h-[38px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-medium inline-flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.copied : t.copy}</span>
                </button>
              </div>
              {notes.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const remaining = notes.filter((n) => n.id !== active.id);
                    setNotes(remaining);
                    setActiveNoteId(remaining[0].id);
                  }}
                  className="min-h-[38px] px-2.5 text-[#D64A2E] dark:text-[#FF8066] text-xs font-medium"
                >
                  {lang === 'es' ? 'Eliminar' : 'Delete'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'prod-listgen') {
    const transformList = (mode: 'numbered' | 'bullet' | 'check' | 'sort' | 'dedupe') => {
      let lines = listRaw
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (mode === 'dedupe') lines = Array.from(new Set(lines));
      else if (mode === 'sort') lines = [...lines].sort((a, b) => a.localeCompare(b));
      else if (mode === 'numbered') lines = lines.map((l, i) => `${i + 1}. ${l}`);
      else if (mode === 'bullet') lines = lines.map((l) => `• ${l}`);
      else if (mode === 'check') lines = lines.map((l) => `- [ ] ${l}`);
      const out = lines.join('\n');
      setListOut(out);
      onAction(`Formatted ${lines.length} list items`);
    };

    return (
      <div className="space-y-4">
        <textarea
          rows={5}
          value={listRaw}
          onChange={(e) => setListRaw(e.target.value)}
          placeholder={lang === 'es' ? 'Un elemento por línea...' : 'One item per line...'}
          className="w-full rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 text-sm text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
        />
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { id: 'numbered', label: '1. 2. 3.' },
            { id: 'bullet', label: '• Viñetas' },
            { id: 'check', label: '[ ] Checklist' },
            { id: 'sort', label: 'A → Z' },
            { id: 'dedupe', label: lang === 'es' ? 'Sin duplicados' : 'Dedupe' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => transformList(btn.id as 'numbered' | 'bullet' | 'check' | 'sort' | 'dedupe')}
              className="min-h-[42px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] hover:border-[#7652D6] dark:hover:border-[#A78BFA] text-xs font-semibold text-[#242336] dark:text-white transition-colors"
            >
              {btn.label}
            </button>
          ))}
        </div>
        {listOut && (
          <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-4 space-y-3">
            <pre className="text-sm whitespace-pre-wrap font-sans text-[#242336] dark:text-white">{listOut}</pre>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(listOut);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="w-full min-h-[44px] rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? t.copied : t.copy}</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (toolId === 'prod-ideas') {
    const addIdea = (e: React.FormEvent) => {
      e.preventDefault();
      if (!ideaInput.trim()) return;
      setIdeas((prev) => [{ id: `${Date.now()}`, text: ideaInput.trim(), stage: 'new' }, ...prev]);
      setIdeaInput('');
      onAction('Saved new idea');
    };

    const stages: { id: IdeaItem['stage']; label: string }[] = [
      { id: 'new', label: lang === 'es' ? 'Nueva' : 'New' },
      { id: 'active', label: lang === 'es' ? 'En marcha' : 'Active' },
      { id: 'done', label: lang === 'es' ? 'Lista' : 'Done' },
    ];

    return (
      <div className="space-y-4">
        <form onSubmit={addIdea} className="flex gap-2">
          <input
            type="text"
            value={ideaInput}
            onChange={(e) => setIdeaInput(e.target.value)}
            placeholder={lang === 'es' ? 'Escribe una idea rápida...' : 'Capture an idea...'}
            className="flex-1 min-h-[46px] rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-3.5 text-sm text-[#242336] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7652D6]/40 dark:focus:ring-[#A78BFA]/40"
          />
          <button
            type="submit"
            className="min-h-[46px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold transition-colors"
          >
            {lang === 'es' ? 'Guardar' : 'Save'}
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {stages.map((st) => {
            const list = ideas.filter((i) => i.stage === st.id);
            return (
              <div
                key={st.id}
                className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#626477] dark:text-[#C4C4D0]">
                  <span>{st.label}</span>
                  <span className="tabular-nums text-[#626477] dark:text-[#C4C4D0]">{list.length}</span>
                </div>
                {list.length === 0 ? (
                  <p className="text-xs text-[#626477] dark:text-[#C4C4D0] py-3">
                    {lang === 'es' ? 'Sin ideas aquí' : 'Empty'}
                  </p>
                ) : (
                  list.map((idea) => (
                    <div
                      key={idea.id}
                      className="rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0]/70 dark:border-[#2D2D38] p-3 space-y-2"
                    >
                      <p className="text-sm text-[#242336] dark:text-white">{idea.text}</p>
                      <div className="flex items-center justify-between gap-2">
                        <select
                          value={idea.stage}
                          onChange={(e) =>
                            setIdeas((prev) =>
                              prev.map((x) =>
                                x.id === idea.id
                                  ? { ...x, stage: e.target.value as IdeaItem['stage'] }
                                  : x
                              )
                            )
                          }
                          className="text-[11px] rounded-lg border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] px-2 py-1 text-[#242336] dark:text-white"
                        >
                          {stages.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => setIdeas((prev) => prev.filter((x) => x.id !== idea.id))}
                          className="text-[#D64A2E] dark:text-[#FF8066] p-1"
                          aria-label="Delete idea"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Pomodoro Timer
  const switchPomo = (mode: 'focus' | 'short' | 'long') => {
    setPomoRunning(false);
    setPomoMode(mode);
    setPomoLeft(mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60);
  };

  const pMin = Math.floor(pomoLeft / 60);
  const pSec = pomoLeft % 60;

  return (
    <div className="rounded-2xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 space-y-5">
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F8F9FC] dark:bg-[#272731]">
        {[
          { id: 'focus', label: lang === 'es' ? 'Enfoque 25m' : 'Focus 25m' },
          { id: 'short', label: lang === 'es' ? 'Pausa 5m' : 'Break 5m' },
          { id: 'long', label: lang === 'es' ? 'Larga 15m' : 'Long 15m' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => switchPomo(m.id as 'focus' | 'short' | 'long')}
            className={`min-h-[40px] rounded-lg text-xs font-medium ${
              pomoMode === m.id
                ? 'bg-[#FFFFFF] dark:bg-[#1D1D24] text-[#242336] dark:text-white shadow-sm'
                : 'text-[#626477] dark:text-[#C4C4D0]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="text-center font-mono text-5xl sm:text-6xl font-bold text-[#242336] dark:text-white tabular-nums py-4">
        {String(pMin).padStart(2, '0')}:{String(pSec).padStart(2, '0')}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setPomoRunning(!pomoRunning)}
          className={`flex-1 min-h-[48px] rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
            pomoRunning
              ? 'bg-[#FF8066] hover:bg-[#E86B52] text-white'
              : 'bg-[#7652D6] hover:bg-[#6542C4] text-white'
          }`}
        >
          {pomoRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>
            {pomoRunning ? (lang === 'es' ? 'Pausar' : 'Pause') : lang === 'es' ? 'Comenzar' : 'Start'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => switchPomo(pomoMode)}
          className="min-h-[48px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-[#242336] dark:text-[#C4C4D0]"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-3 border-t border-[#E5E7F0]/70 dark:border-[#2D2D38] flex items-center justify-between text-xs text-[#626477] dark:text-[#C4C4D0]">
        <span>{lang === 'es' ? 'Sesiones completadas' : 'Completed sessions'}</span>
        <span className="font-mono font-bold text-[#242336] dark:text-white tabular-nums">
          {pomoCount}
        </span>
      </div>
    </div>
  );
};
