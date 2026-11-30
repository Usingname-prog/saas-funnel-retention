// Synthetic monthly SaaS activity, UTC calendar months.
export function generate(n=600, seed=42) {
 let s=seed; const random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:n},(_,i)=>{const cohort=i%6, channel=['Organic','Paid','Referral'][i%3]; const activated=random()<0.75; const paid=activated&&random()<0.45; const active=[cohort]; for(let m=cohort+1;m<6;m++) if(random()<(paid?0.78:0.35)**(m-cohort)) active.push(m); return {id:i+1,cohort,channel,activated,paid,active};});
}
export function analyze(users, cutoff=5) {
 const eligible=users.filter(u=>u.cohort<=cutoff); const activated=eligible.filter(u=>u.activated).length, paid=eligible.filter(u=>u.paid).length;
 const pct=(n,d)=>d?Math.round(n/d*1000)/10:null;
 return {funnel:[{stage:'Signup',count:eligible.length,conversion:pct(eligible.length,eligible.length)},{stage:'Activated',count:activated,conversion:pct(activated,eligible.length)},{stage:'Paid',count:paid,conversion:pct(paid,activated)}],cohorts:Array.from({length:cutoff+1},(_,c)=>{const group=eligible.filter(u=>u.cohort===c);return {cohort:c,size:group.length,retention:Array.from({length:cutoff+1},(_,offset)=>c+offset>cutoff?null:pct(group.filter(u=>u.active.includes(c+offset)).length,group.length))};})};
}
