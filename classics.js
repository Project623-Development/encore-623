/* New instrumental renditions of traditional public-domain melodies.
   Source: The Golden Book of Favorite Songs, 1923 revised edition,
   Hall & McCreary, Chicago, digitized at williamwieland.com.
   Other historical sources are noted per song. No existing recordings used. */
'use strict';
const goldenBook='https://williamwieland.com/scores/GoldenBookofSong1923.pdf';
const classicTracks=[];
function classic(title,artist,collection,sourcePage,tempo,key,meter,phrases,verses,source){
 classicTracks.push({id:'classic — '+title,title,artist,era:'Free classics',collection,
 source:source||goldenBook+'#page='+sourcePage,
 edition:source?(title==='Amazing Grace'?'Southern Harmony (1835), NEW BRITAIN':'The Golden Book of Favorite Songs (1915)'):'The Golden Book of Favorite Songs (1923), scan page '+sourcePage,
 tempo,key,meter,phrases:phrases.map(([notes,chords])=>({notes:notes.split(' ').map(token=>{const [n,d='1']=token.split(':');return [n==='r'?null:Number(n),Number(d)]}),chords:chords.split(' ')})),verses});
}
// Each musical phrase uses scale degrees and quarter-note durations; 8 is upper tonic.
// Separate lyric lines are aligned to phrase onsets. Historical lyrics are used,
// with spelling normalized for singing and individual familiar verses selected.
classic('Auld Lang Syne','Robert Burns · traditional','Folk & celebrations',37,92,60,4,[
 ['-2:1 1:1.5 1:.5 1:1 3:1 2:1.5 1:.5 2:1 3:1','C G'],
 ['1:1.5 1:.5 3:1 5:1 6:3 r:1','C F'],
 ['6:1.5 5:.5 3:1 3:1 1:1.5 2:.5 1:1 2:1','F C G'],
 ['1:1.5 -1:.5 -1:1 -2:1 1:3 r:1','C G C'],
 ['6:1.5 5:.5 3:1 3:1 1:1.5 2:.5 1:1 2:1','F C G'],
 ['6:1.5 5:.5 3:1 5:1 6:3 r:1','F C F'],
 ['6:1.5 5:.5 3:1 3:1 1:1.5 2:.5 1:1 2:1','F C G'],
 ['1:1.5 -1:.5 -1:1 -2:1 1:3 r:1','C G C']
],[
 ['Should auld acquaintance be forgot,','And never brought to mind?','Should auld acquaintance be forgot,','And days of auld lang syne?','For auld lang syne, my dear,','For auld lang syne,','We’ll take a cup of kindness yet,','For auld lang syne.'],
 ['And here’s a hand, my trusty friend,','And give us a hand of thine;','We’ll take a cup of kindness yet,','For auld lang syne.','For auld lang syne, my dear,','For auld lang syne,','We’ll take a cup of kindness yet,','For auld lang syne.']
]);
classic('Silent Night','Franz Gruber · Joseph Mohr','Christmas',65,78,60,3,[
 ['5:1.5 6:.5 5:1 3:3','C'],
 ['5:1.5 6:.5 5:1 3:3','C'],
 ['9:2 9:1 7:3','G'],
 ['8:2 8:1 5:3','C'],
 ['6:2 6:1 8:1.5 7:.5 6:1','F'],
 ['5:1.5 6:.5 5:1 3:3','C'],
 ['6:2 6:1 8:1.5 7:.5 6:1','F'],
 ['5:1.5 6:.5 5:1 3:3','C'],
 ['9:2 9:1 11:1.5 9:.5 7:1','G'],
 ['8:3 10:3','C'],
 ['8:1 5:1 3:1 5:1.5 4:.5 2:1','C G'],
 ['1:6','C']
],[
 ['Silent night!','Holy night!','All is calm,','All is bright.','Round yon virgin','Mother and Child.','Holy infant,','So tender and mild,','Sleep in heavenly','Peace,','Sleep in heavenly','Peace.'],
 ['Silent night!','Holy night!','Shepherds quake','At the sight.','Glories stream from','Heaven afar,','Heavenly hosts sing','Alleluia!','Christ the Savior','Is born,','Christ the Savior is','Born.'],
 ['Silent night!','Holy night!','Son of God,','Love’s pure light,','Radiant beams from','Thy holy face,','With the dawn of','Redeeming grace,','Jesus, Lord, at','Thy birth,','Jesus, Lord, at Thy','Birth.']
]);
classic('Twinkle, Twinkle, Little Star','Jane Taylor · traditional French tune','Family',80,100,60,4,[
 ['1 1 5 5 6 6 5:2','C F C'],
 ['4 4 3 3 2 2 1:2','F C G C'],
 ['5 5 4 4 3 3 2:2','C F C G'],
 ['5 5 4 4 3 3 2:2','C F C G'],
 ['1 1 5 5 6 6 5:2','C F C'],
 ['4 4 3 3 2 2 1:2','F C G C']
],[
 ['Twinkle, twinkle, little star,','How I wonder what you are.','Up above the world so high,','Like a diamond in the sky.','Twinkle, twinkle, little star,','How I wonder what you are.'],
 ['When the blazing sun is gone,','When the nothing shines upon,','Then you show your little light,','Twinkle, twinkle all the night.','Twinkle, twinkle, little star,','How I wonder what you are.']
]);
classic('Are You Sleeping? (Frère Jacques)','Traditional French song','Family',117,104,60,4,[
 ['1 2 3 1 1 2 3 1','C'],
 ['3 4 5:2 3 4 5:2','C G'],
 ['5:.5 6:.5 5:.5 4:.5 3 1 5:.5 6:.5 5:.5 4:.5 3 1','C'],
 ['1 -2 1:2 1 -2 1:2','C G C']
],[
 ['Are you sleeping, are you sleeping?','Brother John, Brother John,','Morning bells are ringing, morning bells are ringing,','Ding, ding, dong; ding, ding, dong.'],
 ['Frère Jacques, Frère Jacques,','Dormez-vous? Dormez-vous?','Sonnez les matines, sonnez les matines,','Ding, ding, dong; ding, ding, dong.']
]);
classic('My Bonnie Lies Over the Ocean','Traditional Scottish song','Folk & celebrations',117,124,60,3,[
 ['-2 3 2 1 2 1 -1 -2 -4:2 r:1','C F C'],
 ['-2 3 2 1 1 0 1 2:3 r:1','C G'],
 ['-2 3 2 1 2 1 -1 -2 -4:2 r:1','C F C'],
 ['-2 -1 2 1 0 -1 0 1:3 r:1','F G C'],
 ['-2:3 1:3 -1:3 2:3','C F G'],
 ['2:2 1 0 0 0 0 -1 0 1:2 2 3:3','G C'],
 ['-2:3 1:3 -1:3 2:3','C F G'],
 ['2:2 1 0 0 0 0 -1 0 1:6','G C']
],[
 ['My Bonnie lies over the ocean,','My Bonnie lies over the sea,','My Bonnie lies over the ocean,','Oh, bring back my Bonnie to me.','Bring back, bring back,','Bring back my Bonnie to me, to me;','Bring back, bring back,','Oh, bring back my Bonnie to me.'],
 ['Oh, blow, ye winds, over the ocean,','And blow, ye winds, over the sea,','Oh, blow, ye winds, over the ocean,','And bring back my Bonnie to me.','Bring back, bring back,','Bring back my Bonnie to me, to me;','Bring back, bring back,','Oh, bring back my Bonnie to me.']
]);
classic('Jingle Bells','James Pierpont','Christmas',116,122,60,4,[
 ['-2 3 2 1 -2:3 r:1','C'],
 ['-2:.5 -2:.5 -2:.5 3:.5 2:.5 1:.5 -1:3 r:1','C F'],
 ['-1 4 3 2 5:3 r:1','F G'],
 ['6:.5 6:.5 5:.5 4:.5 2:.5 3:.5 1:3 r:1','G C'],
 ['-2 3 2 1 -2:3 r:1','C'],
 ['-2 3 2 1 -1:3 r:1','C F'],
 ['-1 4 3 2 5 5 5 5','F G'],
 ['6 5 4 2 1:2 5:2','G C'],
 ['3 3 3:2 3 3 3:2','C'],
 ['3 5 1 2 3:4','C'],
 ['4 4 4 4 4 3 3 3','F C'],
 ['3 2 2 3 2:2 5:2','G'],
 ['3 3 3:2 3 3 3:2','C'],
 ['3 5 1 2 3:4','C'],
 ['4 4 4 4 4 3 3 3','F C'],
 ['5 5 4 2 1:4','G C']
],[
 ['Dashing through the snow,','In a one-horse open sleigh,','O’er the fields we go,','Laughing all the way.','Bells on bobtail ring,','Making spirits bright,','What fun it is to ride and sing','A sleighing song tonight!','Jingle bells, jingle bells,','Jingle all the way!','Oh, what fun it is to ride','In a one-horse open sleigh!','Jingle bells, jingle bells,','Jingle all the way!','Oh, what fun it is to ride','In a one-horse open sleigh!']
]);
classic('Deck the Halls','Traditional Welsh melody','Christmas',64,108,60,4,[
 ['5:1.5 4:.5 3 2 1 2 3 1','C'],
 ['2:.5 3:.5 4:.5 2:.5 3:1.5 2:.5 1 0 1:2','G C'],
 ['5:1.5 4:.5 3 2 1 2 3 1','C'],
 ['2:.5 3:.5 4:.5 2:.5 3:1.5 2:.5 1 0 1:2','G C'],
 ['2:1.5 3:.5 4 2 3:1.5 4:.5 5 2','G C'],
 ['3:.5 4:.5 5:.5 6:.5 7:.5 8:.5 9:.5 10:.5 9 8 7:2','C F G'],
 ['5:1.5 4:.5 3 2 1 2 3 1','C'],
 ['6:.5 6:.5 6:.5 6:.5 5:1.5 4:.5 3 2 1:2','F G C']
],[
 ['Deck the halls with boughs of holly,','Fa la la la la, la la la la.','’Tis the season to be jolly,','Fa la la la la, la la la la.','Don we now our gay apparel,','Fa la la la la, la la la la.','Troll the ancient Yuletide carol,','Fa la la la la, la la la la.'],
 ['See the blazing Yule before us,','Fa la la la la, la la la la.','Strike the harp and join the chorus,','Fa la la la la, la la la la.','Follow me in merry measure,','Fa la la la la, la la la la.','While I tell of Yuletide treasure,','Fa la la la la, la la la la.']
]);
classic('The First Noel','Traditional English carol','Christmas',65,94,60,3,[
 ['3 2 1:2 2 3 4 5:3 6:.5 7:.5 8:2','C G C'],
 ['7 6 5:2 6 7 8 7 6 5:3','C G'],
 ['3 2 1:2 2 3 4 5:3 6:.5 7:.5 8:2','C G C'],
 ['7 6 5:2 6 7 8 7 6 5:3','C G'],
 ['3:2 2 1:3 2:2 3 4:3','C G'],
 ['5:3 8:3 7:2 6 5:3','C G'],
 ['8 7 6:2 5 6 7 8:6','F G C']
],[
 ['The first Noel the angel did say','Was to certain poor shepherds in fields as they lay,','In fields where they lay keeping their sheep','On a cold winter’s night that was so deep.','Noel, Noel,','Noel, Noel,','Born is the King of Israel.'],
 ['They looked up and saw a star','Shining in the east beyond them far,','And to the earth it gave great light,','And so it continued both day and night.','Noel, Noel,','Noel, Noel,','Born is the King of Israel.']
]);
classic('Amazing Grace','John Newton · NEW BRITAIN','Gospel & hymns',null,90,60,3,[
 ['-2 1:2 3:.5 1:.5 3:2 2 1:2 -1','C'],
 ['-2:2 -2 1:2 3:.5 1:.5 3:2 2 5:3','C G'],
 ['3 5:2 3:.5 5:.5 3:2 1 -2:2 -1','C F C'],
 ['1 -1:.5 1:.5 1:2 -1 -2 1:3','G C']
],[
 ['Amazing grace! How sweet the sound,','That saved a wretch like me!','I once was lost, but now am found,','Was blind, but now I see.'],
 ['’Twas grace that taught my heart to fear,','And grace my fears relieved;','How precious did that grace appear','The hour I first believed!'],
 ['Through many dangers, toils, and snares,','I have already come;','’Tis grace hath brought me safe thus far,','And grace will lead me home.']
],'https://www.ccel.org/ccel/walker/harmony/files/hymn/New_Britain.html');
classic('Joy to the World','Isaac Watts · Lowell Mason','Christmas',69,108,60,4,[
 ['8:1.5 7:.5 6 5:1.5 4:.5 3 2 1:2','C G C'],
 ['5:1.5 6:.5 6:1.5 7:.5 7:1.5 8:.5 8:2','G C'],
 ['8 8 7 6 5 5:1.5 4:.5 3 8 8 7 6 5 5:1.5 4:.5 3','C F C'],
 ['3 3 3 3:.5 4:.5 5:2 4:.5 3:.5 2 2 2:.5 3:.5 4:2','C G'],
 ['3:.5 2:.5 1 8:2 6 5 4:.5 3:.5 2 1:4','C F G C']
],[
 ['Joy to the world! The Lord is come;','Let earth receive her King;','Let every heart prepare Him room,','And heaven and nature sing, and heaven and nature sing,','And heaven, and heaven and nature sing.'],
 ['Joy to the world! The Savior reigns;','Let men their songs employ;','While fields and floods, rocks, hills and plains,','Repeat the sounding joy, repeat the sounding joy,','Repeat, repeat the sounding joy.']
]);
classic('My Country, ’Tis of Thee','Samuel F. Smith · traditional tune','Patriotic',3,96,60,3,[
 ['1 1 2 0 1 2 3 3 4 3 2 1','C G C'],
 ['2 1 0 1:3','G C'],
 ['5 5 5 5 4 3 4 4 4 4 3 2','C F'],
 ['3 4:.5 3:.5 2 1 3 4 5 6 4 3 2 1:3','C F G C']
],[
 ['My country, ’tis of thee, sweet land of liberty,','Of thee I sing;','Land where my fathers died, land of the pilgrims’ pride,','From every mountainside, let freedom ring!'],
 ['My native country, thee, land of the noble free,','Thy name I love;','I love thy rocks and rills, thy woods and templed hills;','My heart with rapture thrills like that above.']
]);
classic('O Come, All Ye Faithful','Adeste Fideles · Frederick Oakeley','Christmas',70,104,60,4,[
 ['1 1:2 -2 1 2:2 -2 3 2 3 4 3:2 2 1','C G C'],
 ['-2 -1 0 1:2 -2 -2:1.5 -2:.5 6 5 6 7 8:3','G C'],
 ['8 7 6 7 6 5 3:2 2 1 2 3 4 3:2 2','C F G'],
 ['1 1 0 1 2:2 1 2 3 2 1 0 1:2','C G'],
 ['3 3 2 3 4:2 3 4 5 4 3 2 3:2','C G'],
 ['5 6 5 4 3 4 3 2 1 2 1 0 1:4','C F G C']
],[
 ['O come, all ye faithful, joyful and triumphant,','O come ye, O come ye to Bethlehem.','Come and behold Him, born the King of angels;','O come, let us adore Him,','O come, let us adore Him,','O come, let us adore Him, Christ the Lord.'],
 ['Sing, choirs of angels, sing in exultation,','Sing, all ye citizens of heaven above;','Glory to God, glory in the highest!','O come, let us adore Him,','O come, let us adore Him,','O come, let us adore Him, Christ the Lord.']
]);
classic('Yankee Doodle','Traditional American song','Patriotic',8,120,60,4,[
 ['1 1 2 3 1 3 2 -2','C G'],
 ['1 1 2 3 1 0:2','C G'],
 ['1 1 2 3 4 3 2 1','C F'],
 ['0 -2 -1 0 1:2 r:2','G C'],
 ['-1:1.5 0:.5 -1 -2 -1 0 1 -1','F C'],
 ['-2:1.5 -1:.5 -2 -4 -2 -1 1:2','C G'],
 ['-1:1.5 0:.5 -1 -2 -1 0 1 -1','F C'],
 ['-2 1 0 2 1:4','G C']
],[
 ['Yankee Doodle went to town,','A-riding on a pony,','Stuck a feather in his cap','And called it macaroni.','Yankee Doodle, keep it up,','Yankee Doodle dandy,','Mind the music and the step,','And with the girls be handy.']
]);
classic('Happy Birthday to You','Hill sisters · historic song','Folk & celebrations',null,104,60,3,[
 ['-2:.75 -2:.25 -1 -2 1 0:2','C G'],
 ['-2:.75 -2:.25 -1 -2 2 1:2','G C'],
 ['-2:.75 -2:.25 5 3 1 0 -1:2','C F'],
 ['4:.75 4:.25 3 1 2 1:3','F G C']
],[
 ['Happy birthday to you,','Happy birthday to you,','Happy birthday, dear friend,','Happy birthday to you!'],
 ['Happy birthday to you,','Happy birthday to you,','Happy birthday, dear friend,','Happy birthday to you!']
],'https://commons.wikimedia.org/wiki/File:Golden_Book_Of_Favorite_Songs.pdf');
classic('Battle Hymn of the Republic','Julia Ward Howe · traditional tune','Gospel & patriotic',12,112,60,4,[
 ['-2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 3:.5 4:.5 5:.5 5:.5 5:.5 5:.5 4:.5 3:.5','C'],
 ['4:.5 4:.5 4:.5 4:.5 4:.5 4:.5 4:.5 4:.5 6:.5 8:.5 6:.5 4:.5 3:.5 2:.5 1','F C'],
 ['-2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 -2:.5 3:.5 4:.5 5:.5 5:.5 5:.5 5:.5 4:.5 3:.5','C'],
 ['2 2 2 1 0 1:3','G C'],
 ['8:1.5 8:.5 8 5 5 6 5 3','C'],
 ['4:1.5 4:.5 4 6 6 8 6 4','F'],
 ['8:1.5 8:.5 8 5 5 6 5 3','C'],
 ['2 2 2 1 0 1:3','G C']
],[
 ['Mine eyes have seen the glory of the coming of the Lord;','He is trampling out the vintage where the grapes of wrath are stored;','He hath loosed the fateful lightning of His terrible swift sword;','His truth is marching on.','Glory, glory, hallelujah!','Glory, glory, hallelujah!','Glory, glory, hallelujah!','His truth is marching on.']
]);
classic('Take Me Out to the Ball Game (chorus)','Jack Norworth · Albert von Tilzer','Folk & celebrations',null,126,60,3,[
 ['1:2 8 6 5 3 5:3','C'],
 ['2:2 9 7 6 4 2:3','G'],
 ['-2:2 5 3 1 2 3 4 5:3','C'],
 ['3:2 2 1 2 3 4 5:3','F G'],
 ['1:2 8 6 5 3 5:3','C'],
 ['2:2 9 7 6 4 2:3','G'],
 ['5 5 5 5 6 7 8:3','C G'],
 ['8 7 6 5 4 3 2 1:3','G C']
],[
 ['Take me out to the ball game,','Take me out with the crowd;','Buy me some peanuts and Cracker Jack,','I don’t care if I never get back.','Let me root, root, root for the home team,','If they don’t win, it’s a shame.','For it’s one, two, three strikes, you’re out,','At the old ball game!']
],'https://www.loc.gov/item/2005561767/');
classicTracks[classicTracks.length-1].edition='Take Me Out to the Ball Game (1908), New York Music Co., Library of Congress';
classicTracks.forEach((s,i)=>s.file="classic-"+String(i+1).padStart(2,"0")+".mp3");
const classicById=new Map(classicTracks.map(x=>[x.id,x]));
// Local PCM synthesis; no downloads, third-party assets or network calls.
// Returns a normal WAV so the native media transport, playback speed and timed
// lyric display are the same for built-ins as for user files.
function classicTimeline(s){
 const beat=60/s.tempo, events=[], lyrics=[];
 let t=0;
 const major=[0,2,4,5,7,9,11];
 const pitch=d=>s.key+12*Math.floor((d-1)/7)+major[((d-1)%7+7)%7];
 const chordSets={C:[1,3,5],F:[4,6,8],G:[5,7,9],Am:[6,8,10],Dm:[2,4,6],Em:[3,5,7]};
 function chord(name,start,duration,strength=1){
  const degrees=chordSets[name]||chordSets.C;
  events.push({kind:'bass',n:pitch(degrees[0])-24,t:start,d:Math.min(duration,beat*.92),amp:.14*strength});
  for(let i=0;i<degrees.length;i++)events.push({kind:'piano',n:pitch(degrees[i])-12,t:start+i*.022,d:Math.min(duration,beat*1.3),amp:.057*strength});
 }
 for(let i=0;i<s.meter;i++){
  chord('C',t,beat,.7);events.push({kind:'click',n:i?76:83,t:t+.02,d:.065,amp:.09});t+=beat;
 }
 for(let vi=0;vi<s.verses.length;vi++){
  for(let pi=0;pi<s.phrases.length;pi++){
   const p=s.phrases[pi];const total=p.notes.reduce((a,n)=>a+n[1],0);
   lyrics.push({t,text:s.verses[vi][pi]});
   for(let b=0;b<total;b+=1){
    const name=p.chords[Math.min(p.chords.length-1,Math.floor(b/total*p.chords.length))];
    chord(name,t+b*beat,Math.min(beat,total*beat-b*beat),b%Math.max(2,s.meter)===0?1:.65);
   }
   for(const [d,len] of p.notes){
    if(d!==null)events.push({kind:'piano',n:pitch(d),t,d:beat*len*.92,amp:.17});
    t+=beat*len;
   }
  }
 }
 lyrics.push({t,text:'♪ Instrumental ending ♪'});chord('C',t,beat*2);t+=beat*2;
 return {events,lyrics,duration:t+.35};
}
function renderClassicWav(song){
 const {events,lyrics,duration}=classicTimeline(song);
 const sr=22050, samples=new Float32Array(Math.ceil(duration*sr));const tau=2*Math.PI;
 for(const e of events){
  const start=Math.round(e.t*sr),freq=440*2**((e.n-69)/12),decay=e.kind==='bass'?2.8:4.4;
  const tail=e.kind==='click'?.025:.16, count=Math.min(samples.length-start,Math.ceil((e.d+tail)*sr));
  const phase=tau*freq/sr;
  for(let j=0;j<count;j++){
   const dt=j/sr,env=Math.min(1,dt/(e.kind==='click'?.003:.012))*Math.exp(-dt*decay)*Math.min(1,Math.max(0,(e.d+tail-dt)/tail));
   const x=j*phase;
   const wave=e.kind==='bass'?(Math.sin(x)+.24*Math.sin(2*x))*.8:e.kind==='click'?Math.sin(x)*.65:(Math.sin(x)+.26*Math.sin(2*x)*Math.exp(-dt*3)+.11*Math.sin(3*x)*Math.exp(-dt*7)+.05*Math.sin(4*x))* .72;
   samples[start+j]+=wave*env*e.amp;
  }
 }
 const buffer=new ArrayBuffer(44+samples.length*2),v=new DataView(buffer);
 const put=(off,s)=>{for(let i=0;i<s.length;i++)v.setUint8(off+i,s.charCodeAt(i))};
 put(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);put(8,'WAVE');put(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);put(36,'data');v.setUint32(40,samples.length*2,true);
 let peak=0;for(const f of samples)peak=Math.max(peak,Math.abs(f));const gain=Math.min(3,.85/Math.max(.01,peak));
 for(let i=0;i<samples.length;i++)v.setInt16(44+2*i,Math.round(Math.max(-1,Math.min(1,samples[i]*gain))*32767),true);
 return {blob:new Blob([buffer],{type:'audio/wav'}),lyrics,duration};
}
