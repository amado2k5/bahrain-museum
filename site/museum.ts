import {agesOfPlace} from '#engine/site/kit/parts.ts'
import {apiPage} from "#engine/site/kit/api-page.ts"
import {guides} from '#engine/site/lib/guides.ts'
import {Notes,prose} from '#engine/site/lib/prose.ts'
import {h, type Raw} from '#engine/site/lib/html.ts'
import type {Museum} from '#engine/site/kit/museum.ts'
import {head,type HeadOpts} from '#engine/site/kit/head.ts'
import {recordView} from '#engine/site/kit/views.ts'
import {apiFileOf} from '#engine/site/lib/api-address.ts'
import {footLinks} from '#engine/site/lib/foot-links.ts'
import {raw} from '#engine/site/lib/html.ts'
import type {Ctx} from '#engine/site/kit/museum.ts'
const giving = [["PayPal", "https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD"], ["GoFundMe", "https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone"], ["LaunchGood", "https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum"], ["Buy Me a Coffee", "https://buymeacoffee.com/islammuseum"], ["Patreon (monthly membership)", "https://www.patreon.com/14118699/join"], ["GitHub Sponsors (monthly or once)", "https://github.com/sponsors/amado2k5"], ["Raisely (monthly or once)", "https://build-islam-museum.raiselysite.com/"]]

const nav = h`<nav aria-label="Explore"><a href="/story/two-pearls/">The crossing</a><a href="/map/">Map</a><a href="/years/">Years</a><a href="/soundings/object/">By name</a><a href="/search/">Look up a name</a></nav>`
const help = h`<nav aria-label="Museum information"><a href="/about/">About</a><a href="/about/volunteer/">Volunteer</a><a href="https://shop.islam.museum/">Shop</a><a href="/about/donate/">Donate</a></nav>`

export default {
 standsFor:{period:r=>'/years/'+r.slug+'/'},
 styles:{sheet:['shore.css','fonts.css']},
 firstFonts:['Newsreader','Figtree'],
 engineScripts:['search-keys.js','theme.js'],
 themeColour:{dark:'#38252B',light:'#E1E9DE'},
 pages(ctx:Ctx) {
  const list=[...ctx.store.byId.values()].filter(r=>r.cls!=='media'&&!r.low)
  const names=list.slice().sort((a,b)=>a.label.localeCompare(b.label,'en'))
  const groups=[...new Set(list.map(r=>r.cls))].sort()
  const get=(id:string)=>ctx.store.byId.get(id)!
  const link=(r:typeof list[number])=>h`<a href="${r.url}">${r.label}</a>`
  const links=(records:typeof list)=>h`<ul>${records.map(r=>h`<li>${link(r)}</li>`)}</ul>`
  const views=new Map(list.map(r=>[r.id,recordView(ctx.store,r)]))
  const layout=(url:string,title:string,body:Raw)=>{
   const r=list.find(x=>x.url===url)
   const v=r?views.get(r.id):undefined
   const data=apiFileOf(url)
   const opts:HeadOpts={early:['/assets/theme.js'],url,title:v?.fullTitle??title,...(v?{desc:v.description,jsonLd:v.jsonLd,...(v.card?{card:v.card}:{})}:{})}
   const pageHead=head(ctx.museum,{...opts,index:url!=='/404.html'})
   return h`<!doctype html><html lang="en" dir="ltr"><head>${pageHead}</head><body>
   <a class="skip" href="#main">Skip to content</a>
   <header class="site-head"><a class="brand" href="/"><img alt="" width="42" height="42" src="/emblem.svg">From the Shore · Bahrain</a>${nav}${help}<div class="appearance"><button type="button" id="tone">Change theme</button></div></header>
   <main id="main" tabindex="-1">${body}${data?h`<p><a class="record-json" type="application/json" href="${data}">Record data (JSON)</a></p>`:''}</main>
   <footer class="site-foot"><a class="brand" href="/"><img alt="" src="/emblem.svg" width="42" height="42">From the Shore · Bahrain</a>${nav}${help}<nav aria-label="Policies"><a href="/about/method/">Method</a><a href="/about/privacy/">Privacy</a><a href="/about/licences/">Licences</a><a href="/about/api/">API and MCP</a></nav><ul>${raw(footLinks())}</ul></footer><script type="module" src="/assets/tone.js"></script></body></html>`.s
  }
  const page=(url:string,title:string,body:Raw,family:string)=>ctx.page(url,layout(url,title,body),{family})
  ctx.notFound(layout('/404.html','Page unavailable',h`<h1>Page unavailable</h1><a href="/">Back to the shore</a>`))
  page('/','From the Shore',h`<section class="tide"><p>Bahrain · <span lang="ar" dir="rtl">البحرين</span></p>
   <h1>From the Shore</h1><p>A diver brought up two pearls from the northern beds. One weighed twice as much as the other. What can their weights tell us?</p>
   <a class="action" href="/story/two-pearls/">Follow the shore</a></section>
   <section class="steps"><article><h2>At the landing</h2>${links([get('monument/bu-mahir'),get('route/pearling')])}</article>
   <article><h2>In the archive</h2>${links([get('object/pearling-file'),get('holder/british-library')])}</article>
   <article><h2>Across the islands</h2>${links([get('place/muharraq'),get('place/manama')])}</article></section>
   <h2>Along the Pearling Path</h2>
   <p>Follow the work of divers, merchants and suppliers through the buildings of Muharraq.</p>
   ${links(ctx.records('monument').filter(r=>r.rel?.some(edge=>edge[1]==='place/muharraq')))}
   <p><a href="/cross-reference/">Read a catalogue reference</a> · <a href="/soundings/source/">Browse sources</a></p>`,'home')
  const browse=h`<nav aria-label="By name">${groups.map(cls=>h`<a href="/soundings/${cls}/">${cls}</a>`)}</nav>`
  for(const cls of groups)page('/soundings/'+cls+'/','By name · '+cls,h`<h1>By name</h1>${browse}<h2>${cls}</h2>${links(names.filter(r=>r.cls===cls))}`,'by-name')
  page('/years/','Years',h`<h1>Years</h1><p>Which date marks recognition, and which marks the opening of an embassy?</p><h2>Diplomacy</h2>${links(ctx.records('period'))}<h2>Dynasty</h2>${link(get('state/al-khalifa'))}`,'age-index')
  page('/cross-reference/','Reading a catalogue reference',h`<h1>Reading a catalogue reference</h1>
   <p>The Qatar Digital Library shows a page from ${link(get('object/pearling-file'))}. The reference IOR/R/15/2/132 identifies the file. Its catalogue names the ${link(get('holder/british-library'))} as the holder.</p>
   <p>Look for folio 10r in the digital copy. The letter r identifies the front of the leaf. The image counter gives a different number, 34.</p>
   <p>${link(get('source/bh-archive'))}</p>`,'pair')
  const cities=ctx.records('place').filter(r=>r.kind==='city')
  const units=ctx.records('place').filter(r=>r.kind==='governorate')
  const settlements=ctx.records('place').filter(r=>r.kind==='settlement'||r.kind==='quarter')
  page('/map/','Two cities',h`<h1>Two cities</h1><p>North is up. The points mark city reference coordinates. Muharraq lies northeast of Manama.</p>
   <div class="chart">${cities.map(r=>{
    return h`<a class="pin ${r.slug}" href="${r.url}">${r.label}</a>`})}</div>
   <ul>${cities.map(r=>h`<li>${link(r)} · ${r.facts![0].v}</li>`)}</ul>
   <p>Coordinates from <a href="https://www.geonames.org/">GeoNames</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
   <h2>Settlements and localities</h2>
   <ul>${settlements.map(r=>h`<li>${link(r)} · <bdi lang="ar" dir="rtl">${r.names?.[0]?.t}</bdi></li>`)}</ul>
   <h2>Governorates</h2><p>These assignments use the 2017 boundary layer. They describe the city points in that edition.</p>
   ${links(units)}
   <p>Boundaries from <a href="https://www.geoboundaries.org/">geoBoundaries</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> and Wambacher · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a></p>`,'map')
  const subjects=guides(ctx.store)
  page('/search/','Search',h`<h1>Search the collection</h1>
   <form action="/search/" role="search"><label for="q">Find a place or object</label><div><input id="q" type="search" dir="auto" autocomplete="off"><button>Search</button></div></form>
   <p>Try <a href="/search/#q=Manama">Manama</a> or <a href="/search/#q=Pearling">Pearling</a>.</p>
   <nav aria-label="Subject guides" id="subjects">${subjects.map(g=>h`<h2>${g.title}</h2><ol>${g.links.map(l=>h`<li><a href="${l.url}">${l.label}</a></li>`)}</ol>`)}</nav>
   <div><h2 id="find-status" data-fills="search" role="status" aria-atomic="true">All <span data-claim="records">${names.length}</span> records</h2><a id="clear" hidden href="/search/">Clear</a></div>
   <ul id="results">${names.map(r=>h`<li data-extra="${JSON.stringify([...(r.facts??[]).map(f=>f.v),...(r.names??[]).map(n=>n.t)])}"><small>${r.cls}</small> <a href="${r.url}"><bdi>${r.label}</bdi></a><span dir="auto"></span></li>`)}</ul>
   <script type="module" src="/assets/shore-search.js"></script>`,'search')
  for(const r of list) {
   const back=h`<p><a href="/soundings/${r.cls}/">By name · ${r.cls}</a> · <a href="/">Back to the shore</a></p>`
   if(r.cls==='story'){
    const story=ctx.store.stories.get(r.slug)!
    const notes=new Notes()
    const intro=prose(story.intro,notes)
    const parts=story.parts.map(p=>h`<h2 id="s-${p.n}">${p.title}</h2>${prose(p.text,notes)}`)
    page(r.url,r.label,h`<h1>${r.label}</h1>${intro}${parts}
     <h2>Compare the records</h2>${links([get('object/pearl-18'),get('object/pearl-9'),get('route/pearling')])}
     <h2>References</h2><ol>${notes.list.map((n,i)=>h`<li id="src-${i+1}">${link(get(n.id))} · ${n.loc}</li>`)}</ol>${back}`,'record')
    continue
   }
   const view=views.get(r.id)!
   const related=list.filter(other=>other.id!==r.id && (other.src?.some(s=>s.id===r.id)||r.rel?.some(edge=>edge[1]===other.id)||other.rel?.some(edge=>edge[1]===r.id)))
   const refs=r.src?.filter(s=>s.id!==r.id)??[]
   page(r.url,r.label,h`<p>${r.cls}</p><h1>${r.label}</h1>
    ${r.desc?h`<p>${r.desc}</p>`:''}${r.cls==='period'?view.account:r.x?.summary?h`<p id="h-account">${r.x.summary}</p>`:''}
    ${r.facts?.length?h`<dl>${r.facts.map(f=>h`<dt>${f.k}</dt><dd>${f.v}</dd>`)}</dl>`:''}
    ${r.cls==='source'?h`<p><a href="${r.page}">Read the source</a></p><p>${r.src?.[0]?.loc}</p><p>${r.x?.terms}</p>`:''}
    ${r.cls==='place'&&r.names?.length?h`<p><bdi lang="ar" dir="rtl">${r.names[0].t}</bdi></p>`:''}
    ${r.kind==='governorate'?h`
     <p>${r.geop==='centroid'?'Calculated centre':'Approximate interior point'} · ${r.geo?.[0]}° N, ${r.geo?.[1]}° E</p>
     <h2>Years</h2>${agesOfPlace(ctx.store,view.lines)}
     <h2>Places in this layer</h2>${links([...cities,...settlements].filter(a=>a.x?.unit===r.x?.unit))}
     <p><a href="/map/">View the catalogue map</a></p>`:r.cls==='place'?h`<p>In the 2017 boundary layer, this point falls within ${link(units.find(u=>u.x?.unit===r.x?.unit)!)}.</p><a href="/map/">View places</a>`:''}
    ${r.cls==='period'?h`<h2>Events</h2>${links(ctx.records('event'))}<a href="/years/">All years</a>`:''}
    ${r.cls==='object'||r.cls==='route'?h`<p><a href="${r.id==='object/pearling-file'?'/cross-reference/':'/story/two-pearls/'}">Read the story</a></p>`:''}
    ${related.length?h`<h2>Related records</h2>${links(related)}`:''}
    ${r.cls==='period'?h`<h2>Sources</h2><ol>${view.sources.map((s,i)=>h`<li id="src-${i+1}">${link(get(s.id))} · ${s.loc}</li>`)}</ol>`:refs.length?h`<h2>Sources</h2><ol>${refs.map(s=>h`<li id="src-${refs.indexOf(s)+1}">${link(get(s.id))} · ${s.loc}</li>`)}</ol>`:''}${back}`,r.cls==='period'?'age':'record')
  }
  const contact=h`<a href="mailto:bahrain@islam.museum">bahrain@islam.museum</a>`
  page('/about/','About',h`<h1 class="about-title"><img src="/emblem.svg" width="96" height="96" alt="">About From the Shore</h1><p>Begin with two pearls. Follow a route from Bu Mahir and turn to a file on boat registration. Each record links to its source.</p>
   <p>AI agents built this museum. No human historian has reviewed its texts. Write to ${contact} with questions, corrections or proposals for outreach.</p>
   <p><a href="/soundings/source/">Browse sources</a></p>`,'method')
  page('/about/method/','How the study was made',h`<h1>How the study was made</h1><p>AI agents built this museum. No human historian has reviewed its texts. Each record identifies the source used for the account. Follow a numbered reference to the catalogue or publisher and compare the date, location or measurement with the page.</p>
   <p>The pearl report names a depth and two weights. A separate description of the shore identifies a route. The two sources leave the diver’s departure point open.</p>
   <p><a href="/soundings/source/">Browse sources</a> · <a href="/about/">About the museum</a></p>`,'about')
  page('/about/volunteer/','Volunteer',h`<h1>Volunteer</h1><p>Can you help us read a boat registration record? Start with ${link(get('object/pearling-file'))}. Send a folio number and a transcription to ${contact}. Flag any uncertain readings.</p><p>Volunteering is unpaid.</p>`,'about')
  page('/about/donate/','Donate',h`<h1>Donate</h1><p>Support the work of keeping islam.museum free to visit.</p><ul>${giving.map(([name,url])=>h`<li><a href="${url}">${name}</a></li>`)}</ul>`,'about')
  page('/about/privacy/','Privacy',h`<h1>Privacy</h1><p>Search runs in your browser. Your theme choice stays in local storage on this device. The host adds /.webmcp/bridge.js to each page to connect compatible browsers with the museum tools. An email to ${contact} shares your address and message with the museum. External sites handle their own payments and privacy.</p>`,'about')
  page('/about/licences/','Licences',h`<h1>Licences</h1><p>Check each <a href="/soundings/source/">source record</a> for its terms. The museum retains rights to its original text and artwork. Linked material belongs to its respective rights holder.</p><h2>Typefaces</h2><ul><li>Newsreader · Copyright 2020 The Newsreader Project Authors · <a href="/assets/fonts/newsreader/LICENSE.txt">SIL Open Font License</a></li><li>Figtree · Copyright 2022 The Figtree Project Authors · <a href="/assets/fonts/figtree/LICENSE.txt">SIL Open Font License</a></li><li>Almarai · Copyright 2019 The Almarai Project Authors · <a href="/assets/fonts/almarai/LICENSE.txt">SIL Open Font License</a></li></ul><p>City coordinates from <a href="https://www.geonames.org/">GeoNames</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>`,'about')
  const api=apiPage(ctx.store)
  page('/about/api/',api.title,h`<h1>${api.title}</h1>${api.body}`,'about')
 }
} satisfies Museum
