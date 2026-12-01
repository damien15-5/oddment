import type { Specimen } from '../shared/catalog';
const colors=['#789592','#c76650','#d7bb81','#8e9a6a','#cf9e4f'];
export function Art({item}:{item:Specimen}) {
 const [code,odd]=item.art.split('-'); const number=Number(code?.slice(1)); const kind=['hole','handle','stripe','point','dots','loop','stitch','cap','fold','notch'][number-1]; const named:Record<string,string>={scarlet:'#c76650',red:'#c76650',ruby:'#c76650',blue:'#789592',indigo:'#637d86',green:'#8e9a6a',sage:'#8e9a6a',moss:'#8e9a6a',gold:'#cf9e4f',brass:'#cf9e4f',ochre:'#cf9e4f',ivory:'#d7bb81',cream:'#d7bb81',amber:'#cf9e4f',copper:'#bd7956'}; const color=named[item.name.toLowerCase().split(' ')[0]||'']||colors[item.variant%colors.length]; const stroke='#302e29';
 const common={fill:color,stroke,strokeWidth:2.3,strokeLinejoin:'round' as const};
 return <svg viewBox="0 0 100 100" role="img" aria-label={`${item.name}: ${item.caption}`}>
 <ellipse cx="51" cy="83" rx="28" ry="4" fill="#292b24" opacity=".12" />
 {kind==='hole' && <>
 {odd ? <><path d="M50 16 L78 37 L67 73 H33 L22 37 Z" {...common}/><path d="M50 30 L61 38 L57 54 L43 54 L39 38 Z" fill="#ead3aa" opacity=".7"/></> : <>
 {item.variant===0 && <><ellipse cx="50" cy="51" rx="31" ry="23" {...common}/><ellipse cx="50" cy="51" rx="17" ry="11" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===1 && <><path d="M27 48 Q27 27 50 24 Q73 27 73 48 Q73 69 50 72 Q27 69 27 48Z" {...common}/><path d="M31 38 Q50 30 69 38 M31 58 Q50 66 69 58" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===2 && <><ellipse cx="50" cy="48" rx="25" ry="30" {...common}/><ellipse cx="50" cy="48" rx="19" ry="24" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===3 && <><path d="M25 34 L37 22 H63 L75 34 V64 L63 76 H37 L25 64 Z" {...common}/><path d="M31 39 H69 M31 59 H69" stroke="#f5e8cb" strokeWidth="2"/></>}
 {item.variant===4 && <><path d="M50 14 L72 34 L69 66 L50 79 L31 66 L28 34 Z" {...common}/><path d="M50 14 V27 M36 63 L50 71 L64 63" fill="none" stroke="#f5e8cb" strokeWidth="2"/></>}
 <circle cx="50" cy="49" r="9" fill="#e9dfc9" stroke={stroke} strokeWidth="2"/>
 </>}</>}
 {kind==='handle' && <>{!odd && <path d="M68 39 C91 32 91 67 68 63" fill="none" stroke={stroke} strokeWidth="5"/>}<path d={odd?'M20 47 Q25 76 50 77 Q75 76 80 47 Z':(['M25 36 H72 L66 69 Q50 78 31 69 Z','M24 30 H72 V72 H27 Z','M31 20 H67 L70 72 H28 Z','M32 36 Q29 24 38 22 H58 L66 37 L69 70 Q50 79 30 70 Z','M25 37 H73 Q71 71 49 74 Q27 71 25 37 Z'][item.variant] || '')} {...common}/>{item.variant===1&&!odd&&<path d="M31 41 H42 M31 50 H38 M31 59 H42" stroke={stroke} strokeWidth="2"/>}{item.variant===2&&!odd&&<path d="M29 27 H69" {...common}/>}<path d="M35 45 H62" stroke="#f4e7ca" strokeWidth="2" opacity=".7"/></>}
 {kind==='stripe' && <><rect x="23" y="19" width="54" height="59" rx="3" {...common}/>{(odd?[39,58]:[32,47,62]).map(y=><path key={y} d={`M25 ${y} H75`} stroke="#f4e7ca" strokeWidth="5"/>)}</>}
 {kind==='point' && <><path d={odd?'M24 72 V47 Q24 19 50 19 Q76 19 76 47 V72 Z':'M24 72 V48 L50 16 L76 48 V72 Z'} {...common}/><path d="M33 65 H67" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='dots' && <><rect x="23" y="21" width="54" height="54" rx="5" {...common}/>{(odd?[50]:[40,60]).map(x=><circle key={x} cx={x} cy="48" r="5" fill="#f4e7ca"/>)}</>}
 {kind==='loop' && <>{!odd && <path d="M44 27 V19 C44 8 58 8 58 19 V27" fill="none" stroke={stroke} strokeWidth="3"/>}<path d="M26 27 H74 V66 L50 79 L26 66 Z" {...common}/><circle cx="50" cy="34" r="3" fill="#f4e7ca"/><path d="M36 52 H64 M36 60 H57" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='stitch' && <><rect x="22" y="20" width="56" height="56" rx="3" {...common}/>{!odd && <rect x="28" y="26" width="44" height="44" rx="1" fill="none" stroke="#f4e7ca" strokeWidth="2" strokeDasharray="4 3"/>}<path d="M37 48 H63" stroke={stroke} strokeWidth="1" opacity=".4"/></>}
 {kind==='cap' && <><path d="M42 28 V38 L30 48 V75 H70 V48 L58 38 V28 Z" {...common}/>{!odd && <rect x="39" y="19" width="22" height="11" rx="2" fill="#d8bd80" stroke={stroke} strokeWidth="2"/>}<path d="M39 55 H61 V66 H39 Z" fill="#f4e7ca" opacity=".65"/></>}
 {kind==='fold' && <><path d={odd?'M25 19 H75 V77 H25 Z':'M25 19 H60 L75 34 V77 H25 Z'} {...common}/>{!odd && <path d="M60 19 V34 H75" fill="#f4e7ca" stroke={stroke} strokeWidth="2"/>}<path d="M35 48 H64 M35 56 H62 M35 64 H55" stroke="#f4e7ca" strokeWidth="2"/></>}
 {kind==='notch' && <><path d={odd?'M24 22 H76 V76 H24 Z':'M24 22 H41 Q50 38 59 22 H76 V76 H24 Z'} {...common}/><circle cx="50" cy="53" r="12" fill="none" stroke="#f4e7ca" strokeWidth="2"/></>}
 {number > 10 && <MoreArt number={number} odd={Boolean(odd)} color={color || colors[0]!} variant={item.variant}/>}
 </svg>;
}

function MoreArt({number:n,odd,color,variant}:{number:number;odd:boolean;color:string;variant:number}) {
 const ink='#302e29', light='#f4e7ca';
 const shape={fill:color,stroke:ink,strokeWidth:2.5,strokeLinejoin:'round' as const};
 const line={fill:'none',stroke:ink,strokeWidth:3,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};
 const count=(num:number,draw:(i:number)=>React.ReactNode)=>Array.from({length:num},(_,i)=><g key={i}>{draw(i)}</g>);
 const polygon=(sides:number,outer:number,inner?:number)=>Array.from({length:inner?sides*2:sides},(_,i)=>{const a=-Math.PI/2+i*Math.PI*2/(inner?sides*2:sides);const r=inner && i%2?inner:outer;return `${50+Math.cos(a)*r},${48+Math.sin(a)*r}`}).join(' ');
 let art:React.ReactNode;
 switch(n) {
 case 11: art=<><path d="M25 38 Q50 28 75 38 L72 45 H28 Z" {...shape}/>{count(odd?3:4,i=><path d={`M${30+i*(odd?20:13)} 44 l${i%2?-3:3} 32`} {...line}/>)}</>;break;
 case 12: art=<><circle cx="50" cy="48" r="29" {...shape}/>{!odd&&<circle cx="62" cy="38" r="24" fill="#f2e8d3"/>}</>;break;
 case 13: art=<><circle cx="50" cy="48" r="30" {...shape}/>{odd?<><circle cx="50" cy="48" r="19" {...line}/><circle cx="50" cy="48" r="10" {...line}/></>:<path d="M50 48 c-8 -7 -14 5 -5 11 c13 8 26 -7 18 -19 c-10 -17 -34 -8 -33 10 c1 18 22 25 37 13" {...line}/>}</>;break;
 case 14: case 49: art=<><path d="M20 43 L50 17 L80 43 V77 H20 Z" {...shape}/>{n===14?(odd?<circle cx="50" cy="48" r="9" fill={light} stroke={ink} strokeWidth="2"/>:<rect x="41" y="39" width="18" height="18" fill={light} stroke={ink} strokeWidth="2"/>):<><rect x={odd?57:29} y="54" width="14" height="23" fill={light} stroke={ink} strokeWidth="2"/><rect x={odd?30:57} y="48" width="12" height="12" fill={light} stroke={ink} strokeWidth="2"/></>}</>;break;
 case 15: art=<><rect x="22" y="42" width="56" height="33" rx="3" {...shape}/><path d={odd?'M20 35 H80 V42 H20 Z':'M20 30 L76 17 L79 25 L23 38 Z'} {...shape}/><circle cx="50" cy="55" r="3" fill={light}/></>;break;
 case 16: art=<><circle cx="50" cy="48" r="31" {...shape}/><circle cx="50" cy="48" r="24" fill={light} stroke={ink} strokeWidth="2"/><path d={odd?'M50 68 L43 43 L50 49 L57 43 Z':'M50 28 L43 53 L50 47 L57 53 Z'} fill="#b74e39" stroke={ink} strokeWidth="2"/></>;break;
 case 17: art=<>{count(odd?2:3,i=><ellipse cx="50" cy={odd?38+i*21:29+i*19} rx="12" ry="16" {...line}/>)}</>;break;
 case 18: art=<>{count(odd?4:5,i=><ellipse cx="50" cy="29" rx="9" ry="17" fill={color} stroke={ink} strokeWidth="2" transform={`rotate(${i*360/(odd?4:5)} 50 48)`}/>)}<circle cx="50" cy="48" r="8" fill="#e5ba60" stroke={ink} strokeWidth="2"/></>;break;
 case 19: art=<><circle cx="35" cy="34" r="14" {...shape}/><circle cx="35" cy="34" r="6" fill={light}/><path d="M44 43 L71 70 M58 57 l-6 6 M65 64 l-6 6" {...line}/>{odd&&<path d="M52 51 l-6 6" {...line}/>}</>;break;
 case 20: art=<><path d="M32 30 H68 L72 72 H28 Z M37 30 V23 Q50 12 63 23 V30" {...shape}/><rect x="37" y="37" width="26" height="27" fill={odd?'#554e45':'#f3d782'} stroke={ink} strokeWidth="2"/>{!odd&&<path d="M50 41 Q39 55 50 60 Q61 55 50 41" fill="#d96940"/>}</>;break;
 case 21: art=<><path d="M27 20 H70 V75 H27 Q20 75 20 68 V27 Q20 20 27 20 Z" {...shape}/><path d="M29 21 V75 M36 29 H62" {...line}/>{!odd&&<path d="M54 21 V50 L59 46 L64 50 V21" fill="#e9c878" stroke={ink} strokeWidth="2"/>}</>;break;
 case 22: art=<><path d="M20 77 V44 Q20 17 50 17 Q80 17 80 44 V77 Z" {...shape}/><circle cx="50" cy="45" r="23" fill={light} stroke={ink} strokeWidth="2"/><path d={odd?'M50 25 V45 H52':'M50 27 V45 H66'} {...line}/></>;break;
 case 23: art=<><path d={odd?'M20 44 Q37 23 56 40 L80 27 L75 43 L80 59 L56 49 Q37 66 20 44 Z':'M20 44 Q37 23 56 40 L80 27 L70 44 L80 60 L56 49 Q37 66 20 44 Z'} {...shape}/><circle cx="29" cy="42" r="2" fill={ink}/></>;break;
 case 24: art=<><path d="M15 59 H85 L73 75 H27 Z" {...shape}/><path d="M45 58 V22 M45 24 L22 54 H45" {...line}/><path d="M47 26 L64 54 H47 Z" fill={light} stroke={ink} strokeWidth="2"/>{odd&&<path d="M68 58 V34 L80 55 H68" {...line}/>}</>;break;
 case 25: case 42: art=<>{n===25?<circle cx="50" cy="48" r="30" {...shape}/>:<rect x="21" y="19" width="58" height="58" rx="8" {...shape}/ >}{(odd?(n===25?[[42,48],[58,48]]:[[38,36],[62,36],[38,60],[62,60]]):(n===25?[[40,38],[60,38],[40,58],[60,58]]:[[38,36],[62,36],[50,48],[38,60],[62,60]])).map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={ink}/>)}</>;break;
 case 26: case 54: art=<g transform={odd?'translate(100 0) scale(-1 1)':undefined}><path d="M18 41 H58 V29 L82 49 L58 69 V57 H18 Z" {...shape}/>{n===54&&<><path d="M50 58 V78 M34 78 H66" {...line}/><path d="M32 34 Q39 20 51 25 L57 16 L61 24 L70 27 L62 31 Q61 39 50 40 L43 35 Z" {...shape}/></>}</g>;break;
 case 27: art=<><path d="M28 70 L62 20 L72 27 L39 76 Z" {...shape}/>{odd?<path d="M28 70 Q12 75 20 83 Q31 81 39 76 Z" fill={ink}/>:<path d="M28 70 L18 82 L39 76 Z M27 77 L34 70" fill={light} stroke={ink} strokeWidth="2"/>}</>;break;
 case 28: art=<><rect x="22" y="19" width="56" height="59" {...shape}/><rect x="28" y="25" width="44" height="47" fill={light} stroke={ink} strokeWidth="2"/>{!odd&&<path d="M50 25 V72 M28 49 H72" {...line}/>}</>;break;
 case 29: case 35: art=<polygon points={n===29?polygon(odd?5:6,30):polygon(odd?6:5,32,14)} {...shape}/>;break;
 case 30: art=<>{count(odd?2:3,i=><ellipse cx="50" cy={64-i*15} rx="31" ry="9" {...shape}/>)}</>;break;
 case 31: art=<><circle cx="50" cy="48" r="6" {...shape}/>{odd?<path d="M33 31 L65 68 M66 31 L34 68 M42 43 L56 54 M56 43 L42 54" {...line}/ >:<><path d="M44 48 Q17 20 20 49 Q20 67 44 52 Z M56 48 Q83 20 80 49 Q80 67 56 52 Z" {...shape}/><path d="M45 54 L34 76 M55 54 L66 76" {...line}/></>}</>;break;
 case 32: art=<><path d={odd?'M17 44 Q50 4 83 44 Q73 37 66 44 Q58 37 50 44 Q42 37 34 44 Q25 37 17 44 Z':'M42 67 L50 15 L58 67 Z'} {...shape}/><path d="M50 16 V72 Q50 83 60 78" {...line}/></>;break;
 case 33: art=<><rect x={30+variant} y="39" width={40-variant*2} height="38" rx="3" {...shape}/><path d="M50 39 V31" {...line}/>{!odd&&<path d="M50 12 Q34 27 50 31 Q66 27 50 12" fill="#edb959" stroke={ink} strokeWidth="2"/>}</>;break;
 case 34: art=<path d={odd?'M33 20 H67 V78 H33 Z':'M33 78 V35 L50 16 L67 35 V78 Z'} {...shape}/>;break;
 case 36: art=<><circle cx="50" cy="48" r="30" {...shape}/><circle cx="50" cy="48" r="24" fill={light} stroke={ink} strokeWidth="2"/>{count(odd?4:6,i=><path d="M50 48 V24" {...line} transform={`rotate(${i*360/(odd?4:6)} 50 48)`}/>)}<circle cx="50" cy="48" r="4" fill={ink}/></>;break;
 case 37: art=<><path d="M31 20 Q17 48 31 76 H69 Q83 48 69 20 Z" {...shape}/><path d="M26 32 H74 M26 64 H74" {...line}/>{!odd&&<path d="M50 53 H62 V59 M56 47 V53" {...line}/>}</>;break;
 case 38: art=<><circle cx={odd?50:33} cy="48" r="17" {...shape}/><circle cx={odd?50:33} cy="48" r="12" fill={light}/>{!odd&&<><circle cx="67" cy="48" r="17" {...shape}/><circle cx="67" cy="48" r="12" fill={light}/><path d="M48 46 H52" {...line}/></>}</>;break;
 case 39: art=<><path d="M31 78 V42 H69 V78 M27 35 H73 V43 H27 Z" {...shape}/>{!odd&&<path d="M50 32 Q35 24 48 18 Q57 14 50 7" {...line}/>}</>;break;
 case 40: art=<><path d="M50 20 V72 M38 30 H62 M24 55 Q29 76 50 72 Q71 76 76 55 M24 55 L21 63 M24 55 L32 57 M76 55 L79 63 M76 55 L68 57" {...line}/><circle cx="50" cy="17" r="5" {...line}/>{odd&&<path d="M38 58 Q38 70 50 72 M62 58 Q62 70 50 72 M38 58 L34 63 M62 58 L66 63" {...line}/>}</>;break;
 case 41: art=<><path d={odd?'M50 16 Q82 27 72 53 Q65 70 50 78 Q35 70 28 53 Q18 27 50 16 Z':'M50 16 L57 25 L65 22 L66 32 L75 33 L71 42 L78 48 L70 54 L72 62 L62 62 L58 72 L50 78 L42 72 L38 62 L28 62 L30 54 L22 48 L29 42 L25 33 L34 32 L35 22 L43 25 Z'} {...shape}/><path d="M50 25 V73 M50 47 L36 37 M50 55 L64 42" {...line}/></>;break;
 case 43: art=<><path d="M30 18 L25 78 M70 18 L75 78" {...line}/>{count(odd?4:5,i=><path d={`M${29-i*.7} ${27+i*10} H${71+i*.7}`} {...line}/>)}</>;break;
 case 44: case 56: art=<g transform={n===44&&odd?'translate(100 0) scale(-1 1)':undefined}><path d={n===44?'M58 20 V58 Q58 77 43 77 Q28 77 28 62':'M58 20 V55 Q58 77 42 77 Q27 77 27 60'} {...line}/>{n===56&&!odd&&<path d="M27 60 L35 65" {...line}/>}<circle cx="58" cy="18" r="4" {...shape}/></g>;break;
 case 45: art=<><path d={odd?'M35 42 V28 Q35 12 50 12 Q65 12 65 27':'M35 42 V28 Q35 12 50 12 Q65 12 65 28 V42'} {...line}/><rect x="26" y="40" width="48" height="38" rx="5" {...shape}/><circle cx="50" cy="55" r="4" fill={ink}/><path d="M50 58 V66" {...line}/></>;break;
 case 46: art=odd?<ellipse cx="50" cy="51" rx="21" ry="13" fill={light} stroke={ink} strokeWidth="4" transform="rotate(-15 50 51)"/>:<><ellipse cx="42" cy="66" rx="13" ry="8" fill={ink} transform="rotate(-20 42 66)"/><path d="M54 65 V20 Q76 26 70 44 Q67 33 54 32" {...line}/></>;break;
 case 47: art=<><path d="M36 53 Q30 39 39 37 Q51 32 62 41 Q72 50 65 65 Q61 79 49 79 Q33 79 36 53 Z" {...shape}/>{count(odd?4:5,i=><circle cx={31+i*(odd?12:10)} cy={28-Math.sin(i/(odd?3:4)*Math.PI)*6} r="5" {...shape}/>)}</>;break;
 case 48: art=<><rect x="42" y="17" width="16" height="54" rx="8" {...shape}/>{!odd&&<circle cx="50" cy="70" r="11" {...shape}/>}<path d="M50 25 V68" stroke="#bb4e3a" strokeWidth="5"/><path d="M60 29 H67 M60 39 H65 M60 49 H67" {...line}/></>;break;
 case 50: art=<>{!odd&&<ellipse cx="50" cy="73" rx="31" ry="7" {...shape}/>}<path d="M64 38 Q86 32 82 52 Q80 60 67 60" {...line}/><path d="M25 34 H70 L65 65 Q50 73 30 65 Z" {...shape}/></>;break;
 case 51: art=<><path d={odd?'M50 15 L63 27 L75 25 L70 39 L80 43 L69 53 L73 62 L60 64 L50 78 L40 64 L27 62 L31 53 L20 43 L30 39 L25 25 L37 27 Z':'M50 15 Q70 27 69 53 Q66 70 50 78 Q34 70 31 53 Q30 27 50 15 Z'} {...shape}/><path d="M37 37 L50 44 L63 37 M34 50 L50 57 L66 50 M40 62 L50 67 L60 62" {...line}/></>;break;
 case 52: art=<>{odd?<rect x="25" y="15" width="50" height="65" rx="3" {...shape}/>:<ellipse cx="50" cy="48" rx="27" ry="34" {...shape}/ >}{odd?<rect x="31" y="21" width="38" height="53" fill="#cfdfd7"/>:<ellipse cx="50" cy="48" rx="20" ry="27" fill="#cfdfd7"/>}</>;break;
 case 53: art=<g transform={odd?'translate(100 0) scale(-1 1)':undefined}><path d="M17 65 Q17 55 31 52 L45 46 L52 23 H70 V49 Q75 56 80 61 V70 H17 Z" {...shape}/><path d="M20 65 H79 M48 49 L62 53" {...line}/></g>;break;
 case 55: art=<><path d={odd?'M24 18 H76 V78 H24 Z':'M24 18 l5 3 5 -3 5 3 5 -3 5 3 5 -3 5 3 5 -3 5 3 7 -3 v60 l-5 -3 -5 3 -5 -3 -5 3 -5 -3 -5 3 -5 -3 -5 3 -5 -3 -7 3 Z'} {...shape}/><rect x="33" y="29" width="34" height="37" fill={light} stroke={ink} strokeWidth="2"/><circle cx="50" cy="47" r="9" fill={color}/></>;break;
 case 57: art=<><path d={odd?'M17 48 H83 V59 H17 Z':'M17 69 Q24 25 50 25 Q76 25 83 69 H73 Q69 39 50 39 Q31 39 27 69 Z'} {...shape}/><path d="M15 71 H85" {...line}/></>;break;
 case 58: art=<><path d="M29 17 H71 M29 78 H71 M33 18 Q33 36 48 47 Q33 58 33 77 M67 18 Q67 36 52 47 Q67 58 67 77" {...line}/><path d={odd?'M36 72 Q50 58 64 72 L64 76 H36 Z':'M37 26 H63 Q60 36 50 43 Q40 36 37 26 M45 72 L50 63 L55 72 Z'} fill={color}/></>;break;
 case 59: art=<><rect x="20" y="18" width="60" height="60" {...shape}/><path d={odd?'M36 34 H64 V62 H36 Z':'M50 27 L71 48 L50 69 L29 48 Z'} fill={light} stroke={ink} strokeWidth="2"/></>;break;
 case 60: art=<><path d="M29 63 Q34 57 34 37 Q34 22 50 21 Q66 22 66 37 Q66 57 71 63 Z" {...shape}/><path d="M26 64 H74" {...line}/>{!odd&&<circle cx="50" cy="68" r="5" fill={ink}/>}<circle cx="50" cy="18" r="4" {...shape}/></>;break;
 }
 return <g transform={`translate(${(variant%3-1)*1.5} 0) translate(50 48) scale(${0.91+(variant%3)*0.045} ${0.94+(variant%2)*0.06}) translate(-50 -48)`}>{art}</g>;
}
