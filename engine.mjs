export const columns = 5;
export const labels = {map:'Trail map', compass:'Compass', lens:'Field binoculars', snow:'Snowbank'};
export const initial = () => ({
  cells: [null,'snow',null,null,null,null,'map','map',null,'snow',null,'snow','compass','snow',null,null,null,null,'snow',null,'snow',null,null,null,null],
  selected: null, recovered: false, open: false, answer: null
});
const upgrade = {map:'compass', compass:'lens'};
const goodIndex = (s,i) => Number.isInteger(i) && i >= 0 && i < s.cells.length;
export function select(s,i) {
  if (!goodIndex(s,i) || s.recovered) return [s,'idle'];
  const current = s.cells[i];
  if (s.selected === i) return [{...s, selected:null},'idle'];
  if (s.selected !== null && current && current !== 'snow') {
    const from = s.selected, kind=s.cells[from];
    if (kind === current && upgrade[kind]) {
      const cells = [...s.cells];
      cells[from] = null; cells[i] = upgrade[kind];
      return [{...s,cells,selected:null},cells[i] === 'lens' ? 'ready' : 'merge'];
    }
  }
  if (current === 'snow') return [s,'blocked'];
  if (!current) {
    if (s.selected === null) return [s,'idle'];
    const cells = [...s.cells];
    cells[i] = cells[s.selected]; cells[s.selected] = null;
    return [{...s,cells,selected:null},'move'];
  }
  return [{...s,selected:i},'pick'];
}
export const ready = s => !s.recovered && s.cells.includes('lens');
export function handIn(s) {
  if (!ready(s)) return s;
  const i = s.cells.indexOf('lens');
  return {...s,cells:s.cells.map((k,j)=>i===j?null:k),selected:null,recovered:true};
}
export const openClue = s => s.recovered ? {...s,open:true} : s;
export const answer = (s,value) => s.open && !s.answer && ['time','sender'].includes(value) ? {...s,answer:value} : s;
