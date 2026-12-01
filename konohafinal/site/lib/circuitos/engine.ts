export type Bit = 0 | 1;
export type Gate = 'AND' | 'OR' | 'NOT' | 'XOR' | 'FULL';
export type Kind = Gate | 'input' | 'output';
export type Node = {id:string; kind:Kind; name:string; x:number; y:number; value?:Bit};
export type Wire = {id:string; from:string; port:number; to:string; pin:number};
export type Circuit = {nodes:Node[]; wires:Wire[]};
export type Result = {status:'valid'|'incomplete'|'invalid'; errors:string[]; values:Record<string,(Bit|null)[]>};
export const LIMIT=100;
export const kinds:Kind[]=['input','output','AND','OR','NOT','XOR','FULL'];
export const gates:Gate[]=['AND','OR','NOT','XOR','FULL'];
export const inputs=(k:Kind)=>k==='input'?0:k==='NOT'||k==='output'?1:k==='FULL'?3:2;
export const outputs=(k:Kind)=>k==='output'?0:k==='FULL'?2:1;
export const key=(id:string,p:number)=>`${id}:${p}`;
export function operation(k:Gate,a:Bit,b:Bit=0,c:Bit=0):Bit[]{switch(k){case 'AND':return [(a&b) as Bit];case 'OR':return [(a|b) as Bit];case 'NOT':return [(1-a) as Bit];case 'XOR':return [(a^b) as Bit];case 'FULL':{const p=a^b;return [(p^c) as Bit,((a&b)|(p&c)) as Bit]}}}
export function parseCircuit(raw:unknown):Circuit {
 if(!raw||typeof raw!=='object')throw Error('Formato inválido');
 const o=raw as Circuit;if(!Array.isArray(o.nodes)||!Array.isArray(o.wires)||o.nodes.length>LIMIT||o.wires.length>LIMIT*3)throw Error('Limites do circuito excedidos');
 const validId=(s:unknown)=>typeof s==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(s)&&!['__proto__','constructor','prototype'].includes(s);
 const nodes=o.nodes.map(n=>{if(!n||!validId(n.id)||!kinds.includes(n.kind)||typeof n.name!=='string'||n.name.length>60||!Number.isFinite(n.x)||!Number.isFinite(n.y)||Math.abs(n.x)>10000||Math.abs(n.y)>10000||(n.kind==='input'&&n.value!==0&&n.value!==1))throw Error('Componente inválido');return {id:n.id,kind:n.kind,name:n.name,x:n.x,y:n.y,...(n.kind==='input'?{value:n.value}:{})}});
 const wires=o.wires.map(w=>{if(!w||!validId(w.id)||!validId(w.from)||!validId(w.to)||!Number.isInteger(w.pin)||!Number.isInteger(w.port))throw Error('Conexão inválida');return {id:w.id,from:w.from,to:w.to,port:w.port,pin:w.pin}});
 const c={nodes,wires};const r=simulate(c);if(r.status==='invalid')throw Error(r.errors.join('; '));return c;
}
export function simulate(c:Circuit,override:Record<string,Bit>={}):Result {
 const values:Result['values']=Object.create(null), errors:string[]=[];const invalid=(s:string):Result=>({status:'invalid',errors:[s],values});
 if(c.nodes.length>LIMIT||c.wires.length>LIMIT*3)return invalid('Limite de componentes');
 const map=new Map(c.nodes.map(n=>[n.id,n]));if(map.size!==c.nodes.length||new Set(c.wires.map(w=>w.id)).size!==c.wires.length)return invalid('Identificadores duplicados');
 if(c.nodes.some(n=>!kinds.includes(n.kind)||(n.kind==='input'&&n.value!==0&&n.value!==1)))return invalid('Tipo ou valor inválido');
 const drivers=new Map<string,Wire>(), children=new Map<string,Wire[]>(), degree=new Map(c.nodes.map(n=>[n.id,0]));
 for(const w of c.wires){const a=map.get(w.from),b=map.get(w.to);if(!a||!b||!Number.isInteger(w.pin)||!Number.isInteger(w.port)||w.pin<0||w.port<0||w.pin>=inputs(b.kind)||w.port>=outputs(a.kind))return invalid('Terminais incompatíveis ou inexistentes');const k=key(w.to,w.pin);if(drivers.has(k))return invalid('Entrada com múltiplos sinais');drivers.set(k,w);degree.set(w.to,degree.get(w.to)!+1);children.set(w.from,[...(children.get(w.from)||[]),w]);}
 const queue=c.nodes.filter(n=>degree.get(n.id)===0);let visited=0;
 for(let i=0;i<queue.length;i++){const n=queue[i];visited++;const args=Array.from({length:inputs(n.kind)},(_,p)=>{const w=drivers.get(key(n.id,p));return w?values[w.from]?.[w.port]??null:null});if(n.kind==='input')values[n.id]=[override[n.id]??n.value??0];else if(args.some(v=>v===null)){errors.push(`${n.name}: entrada sem sinal`);values[n.id]=Array(n.kind==='output'?1:outputs(n.kind)).fill(null)}else if(n.kind==='output')values[n.id]=[args[0]];else values[n.id]=operation(n.kind,...args as [Bit,Bit?,Bit?]);for(const w of children.get(n.id)||[]){const d=degree.get(w.to)!-1;degree.set(w.to,d);if(d===0)queue.push(map.get(w.to)!);}}
 if(visited!==c.nodes.length)return invalid('Ciclo combinacional detectado');if(!c.nodes.some(n=>n.kind==='output'))errors.push('Adicione uma saída');return {status:errors.length?'incomplete':'valid',errors,values};
}
export function combinations(ids:string[]):Record<string,Bit>[] {if(ids.length>8)throw Error('Tabela limitada a 8 entradas');return Array.from({length:2**ids.length},(_,i)=>Object.fromEntries(ids.map((id,j)=>[id,((i>>(ids.length-j-1))&1) as Bit])))}
export function truth(c:Circuit){return combinations(c.nodes.filter(n=>n.kind==='input').map(n=>n.id)).map(input=>({input,result:simulate(c,input)}));}
