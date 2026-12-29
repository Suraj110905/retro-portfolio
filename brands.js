const brandAssets={
  python:'python',fastapi:'fastapi',react:'react',mysql:'mysql',mongodb:'mongodb',
  pandas:'pandas',streamlit:'streamlit',plotly:'plotly',sqlite:'sqlite',pytest:'pytest',linkedin:'linkedin',
  java:'java',numpy:'numpy',git:'git',github:'github',postgresql:'postgresql',
  typescript:'typescript','node.js':'nodejs','next.js':'nextjs','tailwind':'tailwindcss',
  'tailwind css':'tailwindcss',sql:'sql'
};
function brandKey(name){return brandAssets[name.toLowerCase()]||''}
function brandLogo(name,extraClass=''){
  const key=brandKey(name);if(!key)return '';
  return `<img class="brand-logo brand-${key} ${extraClass}" src="brands/${key}.svg" alt="" aria-hidden="true">`;
}
function brandBadge(name){
  return `<span class="brand-badge">${brandLogo(name)}<span>${name}</span></span>`;
}
