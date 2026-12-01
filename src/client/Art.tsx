import type { Specimen } from '../shared/catalog';
const colors=['#789592','#c76650','#d7bb81','#8e9a6a','#cf9e4f'];
export function Art({item}:{item:Specimen}) {
 const [kind,odd]=item.art.split('-'); const named:Record<string,string>={scarlet:'#c76650',red:'#c76650',ruby:'#c76650',blue:'#789592',indigo:'#637d86',green:'#8e9a6a',sage:'#8e9a6a',moss:'#8e9a6a',gold:'#cf9e4f',brass:'#cf9e4f',ochre:'#cf9e4f',ivory:'#d7bb81',cream:'#d7bb81',amber:'#cf9e4f',copper:'#bd7956'}; const color=named[item.name.toLowerCase().split(' ')[0]||'']||colors[item.variant%colors.length]; const stroke='#302e29';
 const common={fill:color,stroke,strokeWidth:2.3,strokeLinejoin:'round' as const};
 return <svg viewBox="0 0 100 100" role="img" aria-label={`${item.name}: ${item.caption}`}>
 <ellipse cx="51" cy="83" rx="28" ry="4" fill="#292b24" opacity=".12" />
 {kind==='hole' && <>
 {odd ? <><path d="M50 18 L70 27 L77 48 L70 69 L50 78 L30 69 L23 48 L30 27 Z" {...common}/><path d="M50 30 L61 38 L57 54 L43 54 L39 38 Z" fill="#ead3aa" opacity=".7"/></> : <>
 {item.variant===0 && <><ellipse cx="50" cy="51" rx="31" ry="23" {...common}/><ellipse cx="50" cy="51" rx="17" ry="11" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===1 && <><path d="M27 48 Q27 27 50 24 Q73 27 73 48 Q73 69 50 72 Q27 69 27 48Z" {...common}/><path d="M31 38 Q50 30 69 38 M31 58 Q50 66 69 58" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===2 && <><ellipse cx="50" cy="48" rx="25" ry="30" {...common}/><ellipse cx="50" cy="48" rx="19" ry="24" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===3 && <><path d="M25 34 L37 22 H63 L75 34 V64 L63 76 H37 L25 64 Z" {...common}/><path d="M31 39 H69 M31 59 H69" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===4 && <><path d="M50 14 L72 34 L69 66 L50 79 L31 66 L28 34 Z" {...common}/><path d="M50 14 V27 M36 63 L50 71 L64 63" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 <circle cx="50" cy="49" r="9" fill="#e9dfc9" stroke={stroke} strokeWidth="2"/>
 </>}</>}
 {kind==='handle' && <>{!odd && <path d="M68 39 C93 32 90 69 68 65" fill="none" stroke={stroke} strokeWidth="5"/>}<path d="M25 32 H72 L66 72 Q50 81 31 72 Z" {...common}/><path d="M31 39 H66" stroke="#f4e7ca" strokeWidth="2" opacity=".7"/></>}
 {kind==='stripe' && <><rect x="23" y="19" width="54" height="59" rx="3" {...common}/>{(odd?[39,58]:[32,47,62]).map(y=><path key={y} d={`M25 ${y} H75`} stroke="#f4e7ca" strokeWidth="5"/>)}</>}
 {kind==='point' && <><path d={odd?'M24 72 V47 Q24 19 50 19 Q76 19 76 47 V72 Z':'M24 72 V48 L50 16 L76 48 V72 Z'} {...common}/><path d="M33 65 H67" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='dots' && <><rect x="23" y="21" width="54" height="54" rx="5" {...common}/>{(odd?[50]:[40,60]).map(x=><circle key={x} cx={x} cy="48" r="5" fill="#f4e7ca"/>)}</>}
 {kind==='loop' && <>{!odd && <path d="M44 27 V19 C44 8 58 8 58 19 V27" fill="none" stroke={stroke} strokeWidth="3"/>}<path d="M26 27 H74 V66 L50 79 L26 66 Z" {...common}/><circle cx="50" cy="34" r="3" fill="#f4e7ca"/><path d="M36 52 H64 M36 60 H57" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='stitch' && <><rect x="22" y="20" width="56" height="56" rx="3" {...common}/>{!odd && <rect x="28" y="26" width="44" height="44" rx="1" fill="none" stroke="#f4e7ca" strokeWidth="2" strokeDasharray="4 3"/>}<path d="M37 48 H63" stroke={stroke} strokeWidth="1" opacity=".4"/></>}
 {kind==='cap' && <><path d="M42 28 V38 L30 48 V75 H70 V48 L58 38 V28 Z" {...common}/>{!odd && <rect x="39" y="19" width="22" height="11" rx="2" fill="#d8bd80" stroke={stroke} strokeWidth="2"/>}<path d="M39 55 H61 V66 H39 Z" fill="#f4e7ca" opacity=".65"/></>}
 {kind==='fold' && <><path d={odd?'M25 19 H75 V77 H25 Z':'M25 19 H60 L75 34 V77 H25 Z'} {...common}/>{!odd && <path d="M60 19 V34 H75" fill="#f4e7ca" stroke={stroke} strokeWidth="2"/>}<path d="M35 48 H64 M35 56 H62 M35 64 H55" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='notch' && <><path d={odd?'M24 22 H76 V76 H24 Z':'M24 22 H41 Q50 38 59 22 H76 V76 H24 Z'} {...common}/><circle cx="50" cy="53" r="12" fill="none" stroke="#f4e7ca" strokeWidth="2"/></>}
 </svg>;
}
