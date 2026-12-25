'use strict';
(()=>{
 songCatalog.push(...classicTracks);
 const list=$('catalogList'), search=$('catalogSearch'), era=$('eraFilter'), count=$('catalogCount'), swift=$('swiftFilter'), faves=$('favesFilter'), ready=$('readyFilter'), more=$('moreSongs');
 let limit=35, swiftOnly=false, favoritesOnly=false, readyOnly=false;
 const favorites=new Set(read('encore-song-favorites',[]));
 for(const e of ['Free classics',...Object.keys(catalogGroups)]){const op=document.createElement('option');op.value=e;op.textContent=e;era.append(op)}
 function matching(){const q=search.value.trim().toLowerCase();return songCatalog.filter(s=>(era.value==='all'||era.value===s.era)&&(!readyOnly||classicById.has(s.id))&&(!swiftOnly||s.artist==='Taylor Swift')&&(!favoritesOnly||favorites.has(s.id))&&(!q||(s.title+' '+s.artist+' '+(s.collection||'')).toLowerCase().includes(q))).sort((a,b)=>Number(classicById.has(b.id))-Number(classicById.has(a.id))||a.title.localeCompare(b.title)||a.artist.localeCompare(b.artist))}
 function pick(s){
  media.pause();if(trackURL)URL.revokeObjectURL(trackURL);trackURL=null;media.removeAttribute('src');media.load();
  media.hidden=true;$('song').value='';$('chosenSong').textContent=s.title+' · '+s.artist;$('chosenSong').hidden=false;$('lyricsText').value='';lines=[];plain='';
  const builtin=classicById.has(s.id);
  $('importPanel').hidden=builtin;$('classicInfo').hidden=!builtin;$('classicSource').hidden=!builtin;
  page('stage');
  if(builtin){
   $('trackname').textContent='Free karaoke · instrumental';
   $('classicInfo').textContent='Ready to sing · piano-style arrangement · '+s.collection+' · '+s.edition;
   $('classicSource').href=s.source;
   try{
    const out=classicTimeline(s);trackURL=new URL(s.file,location.href).href;media.src=trackURL;
    lines=out.lyrics;plain=lines.map(l=>l.text).join('\n');$('lyricsText').value=lines.map(l=>'['+String(Math.floor(l.t/60)).padStart(2,'0')+':'+(l.t%60).toFixed(2).padStart(5,'0')+'] '+l.text).join('\n');
    media.load();renderLyrics();media.play().catch(()=>{$('trackname').textContent='Ready — tap Play to sing'});
   }catch(e){$('trackname').textContent='Audio could not load. Choose another song.';$('importPanel').hidden=false;}
  }else{$('trackname').textContent='Import a karaoke track to sing this song';renderLyrics();}
 }
 function render(){const rows=matching();list.replaceChildren();count.textContent=rows.length+' matches · '+rows.filter(s=>classicById.has(s.id)).length+' ready to sing · '+songCatalog.length+' total';for(const s of rows.slice(0,limit)){
  const row=document.createElement('div');row.className='catalog-row';const button=document.createElement('button');button.className='catalog-pick';const title=document.createElement('strong');title.textContent=s.title;const artist=document.createElement('small');artist.textContent=s.artist+' · '+(classicById.has(s.id)?'▶ READY TO SING · '+s.collection:s.era+' · Import needed');button.append(title,artist);button.onclick=()=>pick(s);
  const favorite=document.createElement('button');favorite.className='favorite-song';favorite.textContent=favorites.has(s.id)?'♥':'♡';favorite.setAttribute('aria-label','Favorite '+s.title+' by '+s.artist);favorite.setAttribute('aria-pressed',String(favorites.has(s.id)));favorite.onclick=()=>{favorites.has(s.id)?favorites.delete(s.id):favorites.add(s.id);save('encore-song-favorites',[...favorites]);render()};row.append(button,favorite);list.append(row)
 }more.hidden=rows.length<=limit;if(!rows.length)list.textContent='No matches. Try another search or filter.'}
 function reset(){limit=35;render()}search.addEventListener('input',reset);era.addEventListener('change',reset);ready.onclick=()=>{readyOnly=!readyOnly;if(readyOnly){swiftOnly=false;swift.setAttribute('aria-pressed','false');era.value='all'}ready.setAttribute('aria-pressed',String(readyOnly));reset()};swift.onclick=()=>{swiftOnly=!swiftOnly;if(swiftOnly){readyOnly=false;ready.setAttribute('aria-pressed','false');era.value='all'}swift.setAttribute('aria-pressed',String(swiftOnly));reset()};faves.onclick=()=>{favoritesOnly=!favoritesOnly;faves.setAttribute('aria-pressed',String(favoritesOnly));reset()};more.onclick=()=>{limit+=35;render()};
 document.querySelectorAll('[data-page=catalog]').forEach(b=>b.addEventListener('click',render));render();
})();
