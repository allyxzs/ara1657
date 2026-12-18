
export function compute(d: Record<string, number>) {
  const N = d.population ?? 100000, beta = d.beta ?? 0.3, gamma = d.gamma ?? 0.1;
  const days = Math.floor(d.days ?? 160);
  let I = d.initial_infected ?? 100, S = N - I, R = 0;
  if (N<=0 || I<0 || I>N || beta<0 || gamma<=0 || days<0 || days>3650) throw new Error("invalid SIR parameters");
  let peak = I, peakDay = 0; const curve: {day:number,infected:number}[] = [{day:0,infected:Math.round(I)}];
  const dt = 0.25;
  for (let day=1; day<=days; day++) {
    for (let s=0;s<4;s++) { const inf = beta*S*I/N*dt, rec = gamma*I*dt; S-=inf; I+=inf-rec; R+=rec; }
    if (I>peak) { peak=I; peakDay=day; }
    if (day%10===0 || day===days) curve.push({day, infected: Math.round(I)});
  }
  return { population:N, beta, gamma, days, r0: Math.round(beta/gamma*1000)/1000,
    peak_infected: Math.round(peak), peak_day: peakDay,
    final_susceptible: Math.round(S), final_infected: Math.round(I), final_recovered: Math.round(R),
    attack_rate_percent: Math.round(1000*R/N)/10, curve };
}

export const DEMO: Record<string, number> = {"population": 100000, "initial_infected": 100, "beta": 0.3, "gamma": 0.1, "days": 160};
