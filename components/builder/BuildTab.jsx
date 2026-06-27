'use client';
import { useState } from 'react';
import FunnelPlayer from '@/components/FunnelPlayer';
import { PALETTE, newBlock, newStep, newOption, newField } from '@/components/blockDefs';

export default function BuildTab({ funnel, update }) {
  const [sel, setSel] = useState(0);
  const steps = funnel.steps;
  const step = steps[Math.min(sel, steps.length - 1)];

  function setSteps(next) { update({ ...funnel, steps: next }); }
  function setStep(idx, next) { const c = [...steps]; c[idx] = next; setSteps(c); }
  function setBlock(bIdx, next) {
    const c = { ...step, blocks: step.blocks.map((b, i) => (i === bIdx ? next : b)) };
    setStep(sel, c);
  }

  function addStep() {
    const c = [...steps, newStep(`Step ${steps.length + 1}`)];
    setSteps(c);
    setSel(c.length - 1);
  }
  function removeStep(i) {
    if (steps.length <= 1) return;
    const c = steps.filter((_, x) => x !== i);
    setSteps(c);
    setSel(Math.max(0, i - 1));
  }
  function moveStep(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= steps.length) return;
    const c = [...steps];
    [c[i], c[j]] = [c[j], c[i]];
    setSteps(c);
    setSel(j);
  }
  function addBlock(type) {
    setStep(sel, { ...step, blocks: [...step.blocks, newBlock(type)] });
  }
  function removeBlock(i) {
    setStep(sel, { ...step, blocks: step.blocks.filter((_, x) => x !== i) });
  }

  return (
    <div className="builder">
      {/* Steps column */}
      <div className="builder-col">
        <div className="row between mb"><strong style={{ fontSize: 13 }}>STEPS</strong><button className="palette-btn" style={{ width: 'auto', padding: '4px 10px', margin: 0 }} onClick={addStep}>+ Add</button></div>
        {steps.map((s, i) => (
          <div key={s.id} className={`step-item ${i === sel ? 'active' : ''}`} onClick={() => setSel(i)}>
            <div>
              <div className="sn">STEP {i + 1}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
            </div>
            <div className="row" style={{ gap: 4 }}>
              <button className="palette-btn" style={{ padding: '2px 6px', margin: 0, width: 'auto' }} onClick={(e) => { e.stopPropagation(); moveStep(i, -1); }}>↑</button>
              <button className="palette-btn" style={{ padding: '2px 6px', margin: 0, width: 'auto' }} onClick={(e) => { e.stopPropagation(); moveStep(i, 1); }}>↓</button>
              <button className="palette-btn" style={{ padding: '2px 6px', margin: 0, width: 'auto', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={(e) => { e.stopPropagation(); removeStep(i); }}>✕</button>
            </div>
          </div>
        ))}

        <hr className="hr" />
        <strong style={{ fontSize: 13 }}>THEME</strong>
        <div className="field" style={{ marginTop: 10 }}>
          <label>Accent color</label>
          <input type="color" value={funnel.theme?.accent || '#6c5ce7'} onChange={(e) => update({ ...funnel, theme: { ...funnel.theme, accent: e.target.value } })} style={{ height: 40, padding: 4 }} />
        </div>
        <div className="field">
          <label>Background</label>
          <input type="color" value={funnel.theme?.bg || '#0d1117'} onChange={(e) => update({ ...funnel, theme: { ...funnel.theme, bg: e.target.value } })} style={{ height: 40, padding: 4 }} />
        </div>
      </div>

      {/* Preview */}
      <div className="builder-canvas">
        <div>
          <div className="phone"><FunnelPlayer funnel={funnel} mode="preview" forceStepIndex={Math.min(sel, steps.length - 1)} /></div>
          <p className="muted center" style={{ fontSize: 12, marginTop: 12 }}>Live preview · Step {sel + 1} of {steps.length}</p>
        </div>
      </div>

      {/* Inspector */}
      <div className="builder-col builder-right">
        <div className="field">
          <label>Step name</label>
          <input value={step.name} onChange={(e) => setStep(sel, { ...step, name: e.target.value })} />
        </div>
        <strong style={{ fontSize: 13 }}>BLOCKS</strong>
        <div style={{ marginTop: 10 }}>
          {step.blocks.map((b, i) => (
            <BlockEditor
              key={b.id}
              block={b}
              steps={steps}
              onChange={(nb) => setBlock(i, nb)}
              onRemove={() => removeBlock(i)}
            />
          ))}
        </div>
        <hr className="hr" />
        <strong style={{ fontSize: 13 }}>ADD BLOCK</strong>
        <div className="grid grid-2" style={{ gap: 6, marginTop: 10 }}>
          {PALETTE.map((p) => (
            <button key={p.type} className="palette-btn" onClick={() => addBlock(p.type)}>
              <span style={{ opacity: .6, marginRight: 6 }}>{p.icon}</span>{p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlockEditor({ block, steps, onChange, onRemove }) {
  const stepOptions = [{ value: '', label: 'Next step →' }, ...steps.map((s) => ({ value: s.id, label: `Jump to: ${s.name}` }))];
  return (
    <div className="block-row">
      <div className="row between mb"><span className="bt">{block.type}</span><button className="palette-btn" style={{ padding: '1px 6px', margin: 0, width: 'auto', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={onRemove}>✕</button></div>

      {(block.type === 'heading' || block.type === 'text') && (
        <textarea rows={2} value={block.text} onChange={(e) => onChange({ ...block, text: e.target.value })} />
      )}

      {block.type === 'image' && <p className="muted" style={{ fontSize: 12, margin: 0 }}>Gradient placeholder (uses accent color).</p>}

      {block.type === 'testimonial' && (
        <>
          <textarea rows={2} value={block.quote} onChange={(e) => onChange({ ...block, quote: e.target.value })} placeholder="Quote" />
          <input style={{ marginTop: 6 }} value={block.author} onChange={(e) => onChange({ ...block, author: e.target.value })} placeholder="Author" />
        </>
      )}

      {block.type === 'button' && (
        <>
          <input value={block.label} onChange={(e) => onChange({ ...block, label: e.target.value })} placeholder="Label" />
          <select style={{ marginTop: 6 }} value={block.next || ''} onChange={(e) => onChange({ ...block, next: e.target.value || null })}>
            {stepOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </>
      )}

      {block.type === 'rating' && (
        <>
          <input value={block.question} onChange={(e) => onChange({ ...block, question: e.target.value })} placeholder="Question" />
          <label style={{ marginTop: 8 }}>Max stars</label>
          <input type="number" min={3} max={10} value={block.max} onChange={(e) => onChange({ ...block, max: +e.target.value })} />
        </>
      )}

      {block.type === 'choice' && (
        <>
          <input value={block.question} onChange={(e) => onChange({ ...block, question: e.target.value })} placeholder="Question" />
          <label className="row" style={{ marginTop: 8, gap: 6 }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={block.multi} onChange={(e) => onChange({ ...block, multi: e.target.checked })} /> Allow multiple
          </label>
          <div style={{ marginTop: 8 }}>
            {block.options.map((o, oi) => (
              <div key={o.id} className="row" style={{ gap: 5, marginBottom: 5 }}>
                <input style={{ width: 46 }} value={o.emoji} onChange={(e) => onChange({ ...block, options: block.options.map((x, i) => i === oi ? { ...x, emoji: e.target.value } : x) })} placeholder="🙂" />
                <input value={o.label} onChange={(e) => onChange({ ...block, options: block.options.map((x, i) => i === oi ? { ...x, label: e.target.value } : x) })} />
                <select title="Branch" style={{ width: 70 }} value={o.next || ''} onChange={(e) => onChange({ ...block, options: block.options.map((x, i) => i === oi ? { ...x, next: e.target.value || null } : x) })}>
                  {stepOptions.map((so) => <option key={so.value} value={so.value}>{so.value ? '🔀' : '→'}</option>)}
                </select>
                <button className="palette-btn" style={{ padding: '2px 7px', margin: 0, width: 'auto' }} onClick={() => onChange({ ...block, options: block.options.filter((_, i) => i !== oi) })}>✕</button>
              </div>
            ))}
            <button className="palette-btn" onClick={() => onChange({ ...block, options: [...block.options, newOption()] })}>+ Option</button>
            <p className="muted" style={{ fontSize: 11, margin: '4px 0 0' }}>🔀 = branch this answer to another step.</p>
          </div>
        </>
      )}

      {block.type === 'form' && (
        <>
          <input value={block.label} onChange={(e) => onChange({ ...block, label: e.target.value })} placeholder="Form title" />
          <input style={{ marginTop: 6 }} value={block.cta} onChange={(e) => onChange({ ...block, cta: e.target.value })} placeholder="Button text" />
          <div style={{ marginTop: 8 }}>
            {block.fields.map((f, fi) => (
              <div key={fi} className="row" style={{ gap: 5, marginBottom: 5 }}>
                <input value={f.label} onChange={(e) => onChange({ ...block, fields: block.fields.map((x, i) => i === fi ? { ...x, label: e.target.value, key: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') || x.key } : x) })} />
                <select style={{ width: 90 }} value={f.inputType} onChange={(e) => onChange({ ...block, fields: block.fields.map((x, i) => i === fi ? { ...x, inputType: e.target.value } : x) })}>
                  <option value="text">text</option>
                  <option value="email">email</option>
                  <option value="tel">phone</option>
                  <option value="number">number</option>
                </select>
                <button className="palette-btn" style={{ padding: '2px 7px', margin: 0, width: 'auto' }} onClick={() => onChange({ ...block, fields: block.fields.filter((_, i) => i !== fi) })}>✕</button>
              </div>
            ))}
            <button className="palette-btn" onClick={() => onChange({ ...block, fields: [...block.fields, newField()] })}>+ Field</button>
          </div>
        </>
      )}
    </div>
  );
}
