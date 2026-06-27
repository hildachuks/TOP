// Derives funnel-performance metrics from the raw event log.
export function computeAnalytics(funnel, events) {
  const steps = funnel.steps;
  const bySession = new Map();
  for (const e of events) {
    if (!bySession.has(e.sessionId)) bySession.set(e.sessionId, []);
    bySession.get(e.sessionId).push(e);
  }

  const views = new Set();
  const completes = new Set();
  // Deepest step index reached per session.
  const stepReach = steps.map(() => new Set());

  for (const [sid, evts] of bySession) {
    let sawView = false;
    let deepest = -1;
    for (const e of evts) {
      if (e.type === 'view') sawView = true;
      if (e.type === 'complete') completes.add(sid);
      if (e.type === 'step') {
        const idx = steps.findIndex((s) => s.id === e.stepId);
        if (idx > deepest) deepest = idx;
      }
    }
    if (sawView) views.add(sid);
    for (let i = 0; i <= deepest; i++) stepReach[i].add(sid);
  }

  const totalViews = views.size;
  const totalCompletes = completes.size;
  const funnelSteps = steps.map((s, i) => {
    const reached = stepReach[i].size;
    const prev = i === 0 ? totalViews : stepReach[i - 1].size;
    return {
      id: s.id,
      name: s.name,
      reached,
      dropoff: prev > 0 ? Math.round(((prev - reached) / prev) * 100) : 0,
      pctOfStart: totalViews > 0 ? Math.round((reached / totalViews) * 100) : 0,
    };
  });

  return {
    views: totalViews,
    completes: totalCompletes,
    conversionRate: totalViews > 0 ? +((totalCompletes / totalViews) * 100).toFixed(1) : 0,
    steps: funnelSteps,
  };
}
