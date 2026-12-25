'use strict';
(()=>{
 const list=$('catalogList'), search=$('catalogSearch'), era=$('eraFilter'), count=$('catalogCount'), swift=$('swiftFilter'), faves=$('favesFilter'), more=$('moreSongs');
 let limit=35, swiftOnly=false, favoritesOnly=false;
 const favorites=new Set(read('encore-song-favorites',[]));
 for(const e of Object.keys(catalogGroups)){const op=document.createElement('option');op.value=e;op.textContent=e;era.append(op)}
 function matching(){const q=search.value.trim().toLowerCase();return songCatalog.filter(s=>(era.value==='all'||era.value===s.era)&&(!swiftOnly||s.artist==='Taylor Swift')&&(!favoritesOnly||favorites.has(s.id))&&(!q||(s.title+' '+s.artist).toLowerCase().includes(q))).sort((a,b)=>a.title.localeCompare(b.title)||a.artist.localeCompare(b.artist))}
 function pick(s){
  media.pause(); if(trackURL){URL.revokeObjectURL(trackURL);trackURL=null;media.removeAttribute('src');media.load()}media.hidden=true;$('song').value='';$('trackname').textContent='Import a karaoke track to sing this song';$('chosenSong').textContent=s.title+' · '+s.artist;$('chosenSong').hidden=false;$('lyricsText').value='';lines=[];plain='';renderLyrics();page('stage');
 }
 function render(){const rows=matching();list.replaceChildren();count.textContent=rows.length+' matching song references · '+songCatalog.length+' total';for(const s of rows.slice(0,limit)){
  const row=document.createElement('div');row.className='catalog-row';const button=document.createElement('button');button.className='catalog-pick';const title=document.createElement('strong');title.textContent=s.title;const artist=document.createElement('small');artist.textContent=s.artist+' · '+s.era;button.append(title,artist);button.onclick=()=>pick(s);
  const favorite=document.createElement('button');favorite.className='favorite-song';favorite.textContent=favorites.has(s.id)?'♥':'♡';favorite.setAttribute('aria-label','Favorite '+s.title+' by '+s.artist);favorite.setAttribute('aria-pressed',String(favorites.has(s.id)));favorite.onclick=()=>{favorites.has(s.id)?favorites.delete(s.id):favorites.add(s.id);save('encore-song-favorites',[...favorites]);render()};row.append(button,favorite);list.append(row)
 }more.hidden=rows.length<=limit;if(!rows.length)list.textContent='No matches. Try another search or filter.'}
 function reset(){limit=35;render()}search.addEventListener('input',reset);era.addEventListener('change',reset);swift.onclick=()=>{swiftOnly=!swiftOnly;swift.setAttribute('aria-pressed',String(swiftOnly));reset()};faves.onclick=()=>{favoritesOnly=!favoritesOnly;faves.setAttribute('aria-pressed',String(favoritesOnly));reset()};more.onclick=()=>{limit+=35;render()};
 document.querySelectorAll('[data-page=catalog]').forEach(b=>b.addEventListener('click',render));render();
})();
