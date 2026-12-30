const $=s=>document.querySelector(s)
const stories={
 front:[
 ['The Goths have changed.', 'One family portrait. Four very different accounts.',
 'A new portrait has appeared above the mantel at Ophelia Villa. Bella insists it has always been there. Mortimer declined to comment on the grounds that he was in the middle of a sentence.',
 'Cassandra remembers the photographs being taken. Alexander remembers being promised a snack. Neither remembers who was behind the camera.'],
 ['The old Goths are back.', 'Correction from the picture desk. We found the original.',
 'An envelope marked “Do not bend” turned up under a stack of bills at the Tattler. Inside, a familiar red dress and a very different family photograph.',
 'We regret reporting that the old portrait had disappeared. It was in our office the entire time. The matter of Alexander’s snack remains unresolved.']],
 drama:[
 ['Bob sleeps on the good sofa. Again.', 'A Pancakes exclusive from the other side of the hedge.',
 'At dawn on Friday, Bob Pancakes was spotted fast asleep on the living room sofa. Neighbors say a perfectly good double bed stood empty upstairs.',
 'Eliza has asked this paper to stop referring to a nap as a trial separation.'],
 ['Both sides of the bed blocked.', 'Correction from the decorating desk.',
 'The Pancakes have supplied a floor plan. On the left, a newly purchased end table. On the right, a decorative fern with a generous footprint.',
 'The fern has since moved to the landing. Bob is still asleep.']],
 society:[
 ['Lights out at the Landgraabs’.','The wealthiest house on the block goes dark.',
 'The chandeliers went out midway through a toast. Nancy continued speaking for another six minutes, according to a guest who had time to finish two desserts.',
 'A spokesperson blamed an unexpected interruption to the local power supply.'],
 ['Somebody pay the bill.','The power company has forwarded a final notice.',
 'The interruption was quite expected. Three letters had been delivered to the Landgraab mailbox, where they remained until this morning.',
 'The family is looking into hiring someone to walk to the curb.']],
 hearts:[
 ['Dear Don, which one of us?', 'Three letters to our advice column came in the same handwriting.',
 'Dear Tattler, I have been invited to a very private dinner at eight. Two of my roommates have also been invited to a very private dinner at eight.',
 'Should I wear the red dress? Signed, Cautiously Flirty.'],
 ['Table for four.', 'A clarification from the maître d’.',
 'Don Lothario made a single reservation. The restaurant confirms that the request for privacy referred to the booth.',
 'Wear the red dress. Take separate taxis home.']],
 ads:[
 ['One haunted violin. §10.', 'Barely played. Frequently heard.',
 'A fine instrument in excellent condition, save for a tendency to play itself at three in the morning. Includes bow and one very tired music stand.',
 'Collect in person from the gate at Ophelia Villa. Please do not ring twice.'],
 ['Violin sold. Ghost stayed.', 'The seller has amended the listing.',
 'The new owner reports an entirely ordinary violin. The previous owner reports the same music, only slightly louder.',
 'Wanted, one pair of earplugs. Will trade for a music stand.']],
 obits:[
 ['Local man dies in pool accident.', 'A quiet afternoon swim ends in tragedy.',
 'Residents gathered beside the pool to remember a neighbor known for his excellent grilled cheese and generous approach to borrowing garden tools.',
 'The service will take place on the lawn. Guests are asked to stay out of the water.'],
 ['Pool ladder still missing.', 'Witnesses recall a brief pause before the accident.',
 'One witness described a sudden silence, a faint click and a small green refund floating above the water.',
 'An earlier version called the ladder a permanent fixture. We regret the error.']]
}
const art={
 drama:'<path d="M240 210V97Q240 63 276 63H524Q560 63 560 97V210M252 253v40m296-40v40"/><path fill="#ff91bc" d="M250 182h300v-21a33 33 0 1 1 48 30v62H202v-62a33 33 0 1 1 48-30Z"/>',
 society:'<path fill="#bcf535" d="M380 22 263 192h107l-24 131 181-204H415L460 22Z"/>',
 hearts:'<path fill="#ff91bc" d="M400 306 263 165C175 60 318-25 400 92 482-25 625 60 537 165Z"/>',
 ads:'<path d="M440 230V52l-156 39v179"/><path stroke-width="34" d="M284 103l156-39"/><g fill="#bcf535"><ellipse cx="242" cy="272" rx="42" ry="27"/><ellipse cx="397" cy="232" rx="42" ry="27"/></g>',
 obits:'<path d="M306 250V97a40 40 0 0 1 80 0m68 153V97a40 40 0 0 1 80 0m-228 47h148m-148 62h148"/><path stroke="#bcf535" d="M150 260q50 38 100 0t100 0t100 0t100 0t100 0"/>'
}
function portrait(img,name){
 img.onerror=()=>{img.onerror=null;img.src='https://athena.thesims.com/v2/images/0/'+(name==='g1'?'0x00000503/79ECD061-E919-11EC-8447-42C88C887120/00':'0x00000499/D9981085-FC75-11EB-8CBD-2E2CE62140A4/0'+(name==='g0'?0:Number(name.slice(4))-14))+'.jpg'}
 img.src='press/'+name+'.webp'
}
let corrected=false
function render(){
 const key=Object.hasOwn(stories,location.hash.slice(1))?location.hash.slice(1):'front'
 const front=key==='front'
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 $('.photo').hidden=!front;$('.spot').hidden=front
 if(front){
  portrait($('.family'),corrected?'g1':'g0')
  $('.date').textContent=corrected?'MAXIS / CLASSIC GOTHS':'MAXIS / NEW HOME NEW GOTHS'
 }else $('.spot').innerHTML='<svg viewBox="0 0 800 350" aria-hidden="true"><g stroke="currentColor" stroke-width="12" fill="none" transform="rotate(-9 400 175)">'+art[key]+'</g></svg>'
 const [headline,deck,...body]=stories[key][+corrected]
 $('h2').textContent=headline;$('.deck').textContent=deck
 $('.story').replaceChildren(...body.map(line=>{const p=document.createElement('p');p.textContent=line;return p}))
 $('#correct').textContent=corrected?'↶ Original story':'✎ Corrections'
 $('#correct').setAttribute('aria-pressed',corrected)
}
$('#correct').onclick=()=>{corrected=!corrected;render()}
addEventListener('hashchange',()=>{corrected=false;render();scrollTo(0,0)})
for(const [id,name,line] of [[16,'Bella','I never left. Who told you I left?'],[17,'Mortimer','I have a perfectly good explanation. It needs a second draft.'],[18,'Cassandra','I liked the old frame.'],[15,'Alexander','Did anyone bring the snacks?']]){
 const button=document.createElement('button'), img=new Image()
 img.alt='';portrait(img,'face'+id)
 button.append(img,name)
 button.onclick=()=>{
  document.querySelectorAll('.album button').forEach(b=>b.setAttribute('aria-pressed',b===button))
  $('#quote').textContent='“'+line+'”'
 }
 $('.album').append(button)
}
$('.album button').click();render()
