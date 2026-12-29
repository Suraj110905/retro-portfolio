function pixelIcon(name){
  if(name==='Resume')return '<img class="reference-icon" src="pdf-icon.svg" alt="" aria-hidden="true">';
  return `<img class="reference-icon" src="task-${name}.png" alt="" aria-hidden="true">`;
  const art={
    Home:'<path fill="#24233b" d="M8 7h35v32h5v10H5V39h4z"/><path fill="#b6bdd0" d="M10 6h31v30H10zM7 39h36l3 7H5z"/><path fill="#515e7e" d="M13 9h25v23H13z"/><path fill="#193453" d="M16 12h19v16H16z"/><path fill="#76a8c6" d="M18 14h6v3h4v4h5v4h-9v-3h-4z"/><path fill="#68728c" d="M13 33h25v3H13zM12 41h24v2H12z"/>',
    Projects:'<path fill="#29243c" d="M3 13h18l5 5h19v25H3z"/><path fill="#ae8148" d="M5 12h16l5 5h16v8H5z"/><path fill="#e2bd6c" d="M4 21h43l-5 20H6z"/><path fill="#f4d68b" d="M7 21h37v3H7z"/>',
    Experience:'<path fill="#29233b" d="M4 18h12v-8h18v8h11v26H4z"/><path fill="#926440" d="M18 12h14v7h-3v-4H21v4h-3zM6 20h37v22H6z"/><path fill="#b58452" d="M6 20h37v11l-18 5-19-5z"/><path fill="#e1b66c" d="M21 29h8v7h-8z"/>',
    Skills:'<path fill="#26283e" d="M9 9h32v32H9zM4 13h5v3H4zm0 8h5v3H4zm0 8h5v3H4zm37-16h5v3h-5zm0 8h5v3h-5zm0 8h5v3h-5zM13 4h3v5h-3zm9 0h3v5h-3zm9 0h3v5h-3zm-18 37h3v5h-3zm9 0h3v5h-3zm9 0h3v5h-3z"/><path fill="#76829c" d="M10 10h30v30H10z"/><path fill="#354460" d="M14 14h22v22H14z"/><path fill="#8b9fb5" d="M18 19h5v4h-5zm8-2h5v7h-5zm-8 11h13v3H18z"/>',
    About:'<path fill="#27213a" d="M15 7h20v5h5v19h-5v5h8v5h4v6H3v-6h5v-5h9v-5h-6V13h4z"/><path fill="#b57c65" d="M16 16h19v14h-4v7H20v-7h-4z"/><path fill="#353047" d="M13 17v-6h5V7h14v3h5v8h-7v-5h-9v4z"/><path fill="#30283c" d="M18 20h4v3h-4zm10 0h4v3h-4z"/><path fill="#5885a4" d="M9 37h10l6 4 7-4h9v7H9z"/>',
    Education:'<path fill="#282339" d="M1 18l24-12 24 12-24 12zM11 25l14 7 15-7v10l-15 7-14-7z"/><path fill="#46577b" d="M4 18l21-10 21 10-21 10zM13 27l12 6 13-6v7l-13 6-12-6z"/><path fill="#dfb46b" d="M25 18h16v3h-2v14h4v5h-6v-5h1V21H25z"/>',
    Contact:'<path fill="#28243a" d="M2 12h46v29H2z"/><path fill="#bfc5d7" d="M4 14h42v25H4z"/><path fill="#e0dfeb" d="M5 15h40L25 29z"/><path fill="#77839e" d="M4 16l21 14 21-14v3L25 33 4 19z"/>'
  };
  return `<svg class="pixel-icon" viewBox="0 0 50 50" width="48" height="48" shape-rendering="crispEdges" aria-hidden="true">${art[name]||art.Home}</svg>`;
}
