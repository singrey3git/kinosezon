// Общая нарезка текста на фрагменты для перевода: русский текст между кавычками, тегами и ${…}
export const CYR=/[А-Яа-яЁё]/;
export function maskComments(src){
  // заменяет комментарии пробелами той же длины, чтобы позиции не сдвигались
  const blank=m=>m.replace(/[^\n]/g," ");
  return src.replace(/\/\*[\s\S]*?\*\//g,blank).replace(/<!--[\s\S]*?-->/g,blank)
            .replace(/(^|[\s;{}),])\/\/[^\n]*/g,(m,a)=>a+blank(m.slice(a.length)));
}
const DELIM=/(\$\{|[`"<>{}\n])/;
// segments(src) -> [{start,end,core,pre,post}] только с кириллицей
export function segments(src){
  const masked=maskComments(src); const out=[]; let pos=0;
  for(const part of masked.split(DELIM)){
    const start=pos; pos+=part.length;
    if(!CYR.test(part)) continue;
    const real=src.slice(start,start+part.length);
    const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(real);
    out.push({start,end:start+part.length,pre:m[1],core:m[2],post:m[3]});
  }
  return out;
}
export function translate(src,dict,missing){
  const segs=segments(src); let res="", last=0;
  for(const s of segs){
    res+=src.slice(last,s.start);
    const t=dict[s.core];
    if(t==null){ missing&&missing.add(s.core); res+=src.slice(s.start,s.end); }
    else if(t.startsWith("⌫")) res+=t.slice(1)+s.post;   // ⌫ — убрать пробел перед фрагментом (порядок слов в английском другой)
    else res+=s.pre+t+s.post;
    last=s.end;
  }
  return res+src.slice(last);
}
