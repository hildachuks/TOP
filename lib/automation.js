// Simulated automation engine. In production each action would enqueue a job
// (email send via a provider, delayed wait, webhook POST). Here we resolve the
// template variables and record what *would* have been sent so the UI can show
// a realistic run history — the differentiator vs Perspective is that this is
// available on every tier, not gated behind the top plan.
function render(tpl, lead) {
  return (tpl || '').replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => lead.data?.[k] ?? '');
}

export function runAutomations(automations, lead) {
  const fired = [];
  for (const auto of automations) {
    if (!auto.enabled) continue;
    if (auto.trigger === 'lead_created' || (auto.trigger === 'funnel_completed' && lead.completed)) {
      auto.runs = auto.runs || [];
      const steps = auto.actions.map((a) => {
        if (a.type === 'email') return { type: 'email', to: lead.data?.email || 'unknown', subject: render(a.subject, lead), body: render(a.body, lead) };
        if (a.type === 'wait') return { type: 'wait', minutes: a.minutes };
        if (a.type === 'webhook') return { type: 'webhook', url: a.url };
        return a;
      });
      auto.runs.unshift({ leadId: lead.id, at: Date.now(), steps });
      auto.runs = auto.runs.slice(0, 20);
      fired.push(auto);
    }
  }
  return fired;
}
