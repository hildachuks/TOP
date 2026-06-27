'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

// Renders a funnel one screen at a time inside a phone frame. Used both for the
// live builder preview (mode="preview") and the public funnel (mode="live").
export default function FunnelPlayer({ funnel, mode = 'preview', forceStepIndex = null }) {
  const steps = funnel.steps || [];
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [form, setForm] = useState({});
  const [done, setDone] = useState(false);
  const sessionId = useRef(`s_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`);
  const tracked = useRef(new Set());

  // In the builder we let the editor drive which step is shown.
  const current = forceStepIndex != null ? steps[forceStepIndex] : steps[idx];
  const activeIdx = forceStepIndex != null ? forceStepIndex : idx;

  const theme = funnel.theme || {};
  const accent = theme.accent || '#6c5ce7';

  function track(type, stepId) {
    if (mode !== 'live') return;
    const key = `${type}:${stepId}`;
    if (type !== 'view' && tracked.current.has(key)) return;
    tracked.current.add(key);
    fetch('/api/track', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ funnelId: funnel.id, type, stepId, sessionId: sessionId.current }),
    }).catch(() => {});
  }

  useEffect(() => {
    if (mode === 'live') track('view', steps[0]?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mode === 'live' && current) track('step', current.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  function goNext(targetStepId = null) {
    if (forceStepIndex != null) return; // editor controls navigation
    let nextIdx = idx + 1;
    if (targetStepId) {
      const t = steps.findIndex((s) => s.id === targetStepId);
      if (t !== -1) nextIdx = t;
    }
    if (nextIdx >= steps.length) {
      complete();
      return;
    }
    setIdx(nextIdx);
  }

  async function complete() {
    setDone(true);
    if (mode === 'live') {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          funnelId: funnel.id,
          sessionId: sessionId.current,
          data: { ...form, _answers: answers },
          completed: true,
          stepReached: steps.length,
        }),
      }).catch(() => {});
    }
  }

  const progress = steps.length > 1 ? Math.round(((activeIdx) / (steps.length - 1)) * 100) : 100;
  const isLast = activeIdx === steps.length - 1;

  if (!current) return <div className="fscreen center muted">No steps yet.</div>;

  return (
    <div className="phone-screen" style={{ background: theme.bg || '#0d1117', color: '#fff', '--accent': accent }}>
      <div className="notch" />
      <div className={`fscreen ${current.blocks.some((b) => b.type === 'choice' || b.type === 'form') ? '' : 'center'}`}>
        {steps.length > 1 && (
          <div className="fprogress"><div style={{ width: `${Math.max(8, progress)}%`, background: accent }} /></div>
        )}
        {current.blocks.map((block) => (
          <Block
            key={block.id}
            block={block}
            accent={accent}
            radius={theme.radius || 16}
            answers={answers}
            setAnswers={setAnswers}
            form={form}
            setForm={setForm}
            onAdvance={goNext}
          />
        ))}
        {/* Auto-advance affordance for screens that have no explicit button/choice/form */}
        {!current.blocks.some((b) => ['button', 'choice', 'form'].includes(b.type)) && !isLast && (
          <button className="btn full" style={{ background: accent, marginTop: 'auto' }} onClick={() => goNext()}>
            Continue
          </button>
        )}
        {done && <div className="tag green" style={{ marginTop: 14, alignSelf: 'center' }}>✓ Submitted</div>}
      </div>
    </div>
  );
}

function Block({ block, accent, radius, answers, setAnswers, form, setForm, onAdvance }) {
  switch (block.type) {
    case 'heading':
      return <h2 style={{ fontSize: 24, marginBottom: 10 }}>{block.text}</h2>;
    case 'text':
      return <p style={{ opacity: 0.75, fontSize: 15 }}>{block.text}</p>;
    case 'image':
      return <div className="fhero-img" style={{ background: `linear-gradient(135deg, ${accent}, #00d2a8)`, borderRadius: radius }} />;
    case 'testimonial':
      return (
        <div style={{ borderLeft: `3px solid ${accent}`, padding: '4px 0 4px 14px', margin: '14px 0', opacity: 0.9 }}>
          <div style={{ fontStyle: 'italic' }}>&ldquo;{block.quote}&rdquo;</div>
          <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>— {block.author}</div>
        </div>
      );
    case 'button':
      return (
        <button className="btn full" style={{ background: accent, marginTop: 'auto' }} onClick={() => onAdvance(block.next)}>
          {block.label}
        </button>
      );
    case 'choice': {
      const sel = answers[block.id] || (block.multi ? [] : null);
      const pick = (opt) => {
        if (block.multi) {
          const arr = Array.isArray(sel) ? sel : [];
          const next = arr.includes(opt.label) ? arr.filter((x) => x !== opt.label) : [...arr, opt.label];
          setAnswers({ ...answers, [block.id]: next });
        } else {
          setAnswers({ ...answers, [block.id]: opt.label });
          setTimeout(() => onAdvance(opt.next), 180);
        }
      };
      return (
        <div style={{ marginBottom: 10 }}>
          <h3 style={{ fontSize: 20, marginBottom: 16 }}>{block.question}</h3>
          {block.options.map((opt) => {
            const isSel = block.multi ? (Array.isArray(sel) && sel.includes(opt.label)) : sel === opt.label;
            return (
              <div key={opt.id} className={`choice-opt ${isSel ? 'sel' : ''}`} style={isSel ? { background: accent, borderColor: accent } : {}} onClick={() => pick(opt)}>
                {opt.emoji && <span className="emoji">{opt.emoji}</span>}
                <span>{opt.label}</span>
              </div>
            );
          })}
          {block.multi && (
            <button className="btn full" style={{ background: accent, marginTop: 8 }} onClick={() => onAdvance()}>Continue</button>
          )}
        </div>
      );
    }
    case 'rating': {
      const val = answers[block.id] || 0;
      return (
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: 20 }}>{block.question}</h3>
          <div className="rating-row">
            {Array.from({ length: block.max || 5 }).map((_, i) => (
              <span key={i} className={`star ${i < val ? 'on' : ''}`} onClick={() => { setAnswers({ ...answers, [block.id]: i + 1 }); setTimeout(() => onAdvance(), 180); }}>★</span>
            ))}
          </div>
        </div>
      );
    }
    case 'form':
      return (
        <form
          style={{ marginTop: 8 }}
          onSubmit={(e) => { e.preventDefault(); onAdvance(); }}
        >
          {block.label && <h3 style={{ fontSize: 19, marginBottom: 14 }}>{block.label}</h3>}
          {block.fields.map((f) => (
            <div className="field" key={f.key}>
              <label>{f.label}{f.required ? ' *' : ''}</label>
              <input
                type={f.inputType || 'text'}
                required={f.required}
                value={form[f.key] || ''}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                placeholder={f.label}
              />
            </div>
          ))}
          <button className="btn full" style={{ background: accent, marginTop: 6 }} type="submit">{block.cta || 'Continue'}</button>
        </form>
      );
    default:
      return null;
  }
}
