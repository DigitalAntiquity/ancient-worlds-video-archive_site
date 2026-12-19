(() => {
  'use strict';

  const TEXT = {
    en: {
      upExplore:'Back to the top of Explore',upEvents:'Back to the top of Events',
      events:'Events',findEvent:'Find an event',noEvents:'No matching events',
      reportForVideo:'Broken-link report for this video',stagingBanner:'PRIVATE STAGING PREVIEW · Draft and proposed changes are visible only on this computer.',
      cookieTitle:'Your privacy choices',cookieCopy:'This archive stores your language and privacy preferences in your browser. If you allow thumbnails or embeds from external video platforms such as YouTube, Vimeo or others, those services may use cookies or collect device data. External media stays blocked until you opt in.',cookieAllow:'Allow external media',cookieReject:'Reject optional media',cookieCustomize:'Settings',cookieSave:'Save choice',cookieMedia:'External video thumbnails and embedded players',cookieSettings:'Cookie settings',cookieNeeded:'Allow external video content to load previews and play this video.',cookieAllowInPlayer:'Allow and play',
      skip:'Skip to content',navHome:'Home',navExplore:'Explore',bookmark:'Bookmark this website',language:'Language',openMenu:'Open menu',closeMenu:'Close menu',
      curated:'A CURATED COLLECTION',subtitle:'Lectures, Documentaries, Interviews, Discoveries and More from the Ancient Worlds',heroCopy:'Explore the histories, ideas and material cultures that shaped our world.',exploreCollection:'Explore the collection',manualPolicy:'New videos are added exclusively through manual administrator actions or manually reviewed visitor suggestions. The catalogue never searches for or automatically imports new uploads from YouTube or any other site. Videos are not stored; the archive only links to them.',theArchive:'THE ARCHIVE',collection:'Explore the collection',filters:'Filters',searchLabel:'Search the archive',searchPlaceholder:'Find a video',category:'Category',allCategories:'All categories',languageFilter:'Video language',anyLanguage:'Any language',channel:'Channel',allChannels:'All channels',tag:'Tag',allTags:'All tags',keyword:'Keyword',allKeywords:'All keywords',topic:'Topic',allTopics:'All topics',period:'Historical period',allPeriods:'All periods',location:'Location',allLocations:'All locations',event:'Event',allEvents:'All events',byEvent:'BY EVENT',uploadFrom:'Upload from',uploadTo:'Upload to',addedFrom:'Added to catalogue from',addedTo:'Added to catalogue to',clearFilters:'Clear filters',applyFilters:'Apply filters',sortBy:'Sort by',sortRecent:'Recently added',sortOldAdded:'Earliest added',sortUploadNew:'Newest uploads',sortUploadOld:'Oldest uploads',sortTitleAZ:'Title A–Z',sortTitleZA:'Title Z–A',editorsSelection:"EDITOR'S SELECTION",featured:'Featured',freshFromArchive:'FRESH FROM THE ARCHIVE',recentlyAdded:'Recently added',awaitingStories:'A LIVING ARCHIVE',emptyTitle:'The collection is taking shape',emptyCopy:'There are no published videos to show just yet. Check back as this curated archive grows.',endOfResults:'You have reached the end of the collection.',helpBuild:'HELP BUILD THE ARCHIVE',foundSomething:'Have you found something that is not in the collection or is not working?',shareDiscovery:'Share a video or let us know if any link is no longer available.',suggestVideo:'Suggest a video',reportLink:'Report a broken link',footerNote:'A curated, human-led archive. Never automatically discovered.',initiativePrefix:'An initiative of the',initiativeSuffix:'Teaching Innovation Project ·',ucmName:'Complutense University of Madrid',nowPlaying:'NOW PLAYING',closePlayer:'Close player',closeDialog:'Close dialog',embedUnavailable:'This video may be unavailable, private or restricted from embedding.',watchOnYoutube:'Open on YouTube ↗',playerHint:'If playback is unavailable or restricted, open the video directly on YouTube:',keepClose:'KEEP THE ARCHIVE CLOSE',bookmarkHelpTitle:'Save this archive for later',bookmarkHelpCopy:"Your browser does not allow this page to add a bookmark automatically. Use your browser's bookmark or favourites menu, or press:",windowsLinux:'Windows / Linux',bookmarkMenuHint:'You can also choose “Bookmark” or “Add to favourites” from your browser menu.',formLinkStatus:'VISITOR FEEDBACK',formNotConnectedTitle:'Feedback form not connected yet',suggestionFormNotConfigured:'The Google Form for video suggestions has not been connected yet. Suggestions are reviewed manually and submission does not guarantee publication.',reportFormNotConfigured:'The Google Form for broken-link reports has not been connected yet.',comingSoon:'COMING IN A LATER PHASE',loading:'Loading the public catalogue…',catalogueError:'The catalogue could not be loaded right now. Please try again later.',videoCountOne:'1 video',videoCountMany:'{count} videos',resultOne:'1 result',resultMany:'{count} results',noMatches:'No videos match these search criteria.',dateUnavailable:'Upload date unavailable',uncategorized:'Uncategorised',loadMore:'Load more',suggestComingTitle:'Suggest a video',suggestComingCopy:'Visitor suggestion forms and review are planned for a later phase. New videos are added only after manual administrator review.',reportComingTitle:'Report a broken link',reportComingCopy:'Broken-link reporting and review are planned for a later phase.',
      },
    es: {
      upExplore:'Volver al inicio de Explorar',upEvents:'Volver al inicio de Eventos',
      events:'Eventos',findEvent:'Buscar un evento',noEvents:'No hay eventos que coincidan',
      reportForVideo:'Aviso de enlace roto para este vídeo',stagingBanner:'VISTA PREVIA PRIVADA · Los borradores y cambios propuestos solo se ven en este equipo.',
      cookieTitle:'Tus opciones de privacidad',cookieCopy:'Este archivo guarda en tu navegador las preferencias de idioma y privacidad. Si permites miniaturas o reproductores de plataformas externas, como YouTube, Vimeo u otras, esos servicios pueden usar cookies o recopilar datos del dispositivo. El contenido externo permanece bloqueado hasta que lo autorices.',cookieAllow:'Permitir contenido externo',cookieReject:'Rechazar contenido opcional',cookieCustomize:'Configurar',cookieSave:'Guardar elección',cookieMedia:'Miniaturas y reproductores de vídeo externos',cookieSettings:'Configuración de privacidad',cookieNeeded:'Permite el contenido de vídeo externo para cargar la vista previa y reproducirlo.',cookieAllowInPlayer:'Permitir y reproducir',
      skip:'Saltar al contenido',navHome:'Inicio',navExplore:'Explorar',bookmark:'Guardar esta web en favoritos',language:'Idioma',openMenu:'Abrir menú',closeMenu:'Cerrar menú',
      curated:'UNA COLECCIÓN SELECCIONADA',subtitle:'Conferencias, documentales, entrevistas, descubrimientos y más sobre los mundos antiguos',heroCopy:'Explora las historias, ideas y culturas materiales que dieron forma a nuestro mundo.',exploreCollection:'Explorar la colección',manualPolicy:'Los vídeos nuevos se añaden exclusivamente mediante acciones manuales del administrador o sugerencias de visitantes revisadas manualmente. El catálogo nunca busca ni importa automáticamente nuevas subidas de YouTube ni de otro sitio. Los vídeos tampoco se almacenan, sino que solo se enlazan.',theArchive:'EL ARCHIVO',collection:'Explora la colección',filters:'Filtros',searchLabel:'Buscar en el archivo',searchPlaceholder:'Buscar un vídeo',category:'Categoría',allCategories:'Todas las categorías',languageFilter:'Idioma del vídeo',anyLanguage:'Cualquier idioma',channel:'Canal',allChannels:'Todos los canales',tag:'Etiqueta',allTags:'Todas las etiquetas',keyword:'Palabra clave',allKeywords:'Todas las palabras clave',topic:'Tema',allTopics:'Todos los temas',period:'Periodo histórico',allPeriods:'Todos los periodos',location:'Lugar',allLocations:'Todos los lugares',event:'Evento',allEvents:'Todos los eventos',byEvent:'POR EVENTO',uploadFrom:'Subido desde',uploadTo:'Subido hasta',addedFrom:'Añadido al catálogo desde',addedTo:'Añadido al catálogo hasta',clearFilters:'Borrar filtros',applyFilters:'Aplicar filtros',sortBy:'Ordenar por',sortRecent:'Añadidos recientemente',sortOldAdded:'Añadidos hace más tiempo',sortUploadNew:'Subidas más recientes',sortUploadOld:'Subidas más antiguas',sortTitleAZ:'Título A–Z',sortTitleZA:'Título Z–A',editorsSelection:'SELECCIÓN EDITORIAL',featured:'Destacados',freshFromArchive:'RECIENTES DEL ARCHIVO',recentlyAdded:'Añadidos recientemente',awaitingStories:'UN ARCHIVO VIVO',emptyTitle:'La colección está tomando forma',emptyCopy:'Todavía no hay vídeos publicadas. Vuelve pronto para descubrir cómo crece este archivo seleccionado.',endOfResults:'Has llegado al final de la colección.',helpBuild:'AYÚDANOS A CREAR EL ARCHIVO',foundSomething:'¿Has encontrado algo que no esté en la colección o que no funcione?',shareDiscovery:'Comparte un vídeo o avísanos si alguno de los enlaces ya no está disponible.',suggestVideo:'Sugerir un vídeo',reportLink:'Informar de un enlace roto',footerNote:'Un archivo seleccionado por personas. Nunca recopila vídeos automáticamente.',initiativePrefix:'Iniciativa del Proyecto de Innovación Docente',initiativeSuffix:'·',ucmName:'Universidad Complutense de Madrid',nowPlaying:'REPRODUCIENDO',closePlayer:'Cerrar reproductor',closeDialog:'Cerrar diálogo',embedUnavailable:'Este vídeo puede no estar disponible, ser privado o tener restringida la inserción.',watchOnYoutube:'Abrir en YouTube ↗',playerHint:'Si la reproducción no está disponible o está restringida, abre el vídeo directamente en YouTube:',keepClose:'TEN EL ARCHIVO A MANO',bookmarkHelpTitle:'Guarda este archivo para más tarde',bookmarkHelpCopy:'Tu navegador no permite que esta página añada marcadores automáticamente. Usa el menú de marcadores o favoritos, o pulsa:',windowsLinux:'Windows / Linux',bookmarkMenuHint:'También puedes elegir «Añadir a marcadores» o «Añadir a favoritos» en el menú del navegador.',formLinkStatus:'SUGERENCIAS Y AVISOS',formNotConnectedTitle:'Formulario todavía no conectado',suggestionFormNotConfigured:'El formulario de Google para sugerir vídeos aún no está conectado. Las sugerencias se revisan manualmente y enviarlas no garantiza su publicación.',reportFormNotConfigured:'El formulario de Google para informar de enlaces rotos aún no está conectado.',comingSoon:'DISPONIBLE EN UNA FASE POSTERIOR',loading:'Cargando el catálogo público…',catalogueError:'No se ha podido cargar el catálogo ahora mismo. Inténtalo de nuevo más tarde.',videoCountOne:'1 vídeo',videoCountMany:'{count} vídeos',resultOne:'1 resultado',resultMany:'{count} resultados',noMatches:'Ningún vídeo coincide con estos criterios.',dateUnavailable:'Fecha de subida no disponible',uncategorized:'Sin categoría',loadMore:'Cargar más',suggestComingTitle:'Sugerir un vídeo',suggestComingCopy:'Los formularios de sugerencias de visitantes y su revisión están previstos para una fase posterior. Cada vídeo nuevo se añade solo tras la revisión manual del administrador.',reportComingTitle:'Informar de un enlace roto',reportComingCopy:'El envío y la revisión de avisos de enlaces rotos están previstos para una fase posterior.',
    }
  };

  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  let savedLanguage='',savedMediaConsent='';try{savedLanguage=localStorage.getItem('awa-language')||'';savedMediaConsent=localStorage.getItem('awa-external-media-consent')||'';}catch{}
  const state = { lang: savedLanguage === 'es' ? 'es' : 'en', mediaConsent:savedMediaConsent==='allow'?'allow':savedMediaConsent==='deny'?'deny':'', currentVideoId:'', all: [], shown: 24, pageSize: 24, focusBeforeDialog: null, catalogueFailed: false, appliedFilters: { category:'', event:'', language:'', channel:'', uploadFrom:'', uploadTo:'', addedFrom:'', addedTo:'' } };
  const t = key => TEXT[state.lang][key] || TEXT.en[key] || key;
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
  const val = (...values) => values.find(value => value !== undefined && value !== null && value !== '');
  const list = value => Array.isArray(value) ? value : (value == null || value === '' ? [] : String(value).split(/[,;|]/).map(s=>s.trim()).filter(Boolean));
  const videoId = video => val(video.youtube_video_id, video.youtube_id, video.video_id, video.id);
  const titleOf = video => {
    return state.lang === 'es' ? val(video.catalogue_title_es, video.catalogue_title, video.catalogue_title_en, video.title, video.original_youtube_title, '') : val(video.catalogue_title_en, video.catalogue_title, video.title, video.original_youtube_title, '');
  };
  const categoryCanonical = video => val(video.category_en, video.category, video.category_name, video.category_label, '');
  const categoryOf = video => {
    const canonical=categoryCanonical(video);
    return standardCategory(state.lang==='es'?val(video.category_es,canonical):val(video.category_en,canonical));
  };
  const eventCanonical = video => val(video.event_en, video.event, '');
  const eventOf = video => state.lang === 'es' ? val(video.event_es, eventCanonical(video)) : eventCanonical(video);
  const termCanonical = (video,kind) => list(video[`${kind}_en`]).length?list(video[`${kind}_en`]):list(video[kind]);
  const termLocalized = (video,kind) => {
    const english=termCanonical(video,kind),localized=list(video[`${kind}_${state.lang}`]);
    return state.lang==='es'&&localized.length===english.length?localized:english;
  };
  const uploadDate = video => val(video.youtube_upload_timestamp, video.youtube_upload_date, video.upload_date, video.youtube_upload_api_value, '');
  const uploadTime = video => {const raw=uploadDate(video);if(!raw)return 0;const time=new Date(raw).getTime();return Number.isFinite(time)?time:0;};
  const addedDate = video => val(video.catalogue_added_at, video.added_at, video.catalogue_date, '');
  function compareAdded(a, b, ascending = false) {
    const left = Date.parse(addedDate(a)), right = Date.parse(addedDate(b));
    if (!Number.isFinite(left)) return Number.isFinite(right) ? 1 : 0;
    if (!Number.isFinite(right)) return -1;
    return ascending ? left - right : right - left;
  }
  const dateValue = value => { if (!value) return ''; const d=new Date(value); return Number.isNaN(d.getTime()) ? String(value).slice(0,10) : d.toISOString().slice(0,10); };
  const displayDate = value => {const normalized=dateValue(value);if(!normalized)return t('dateUnavailable');const d=new Date(`${normalized}T12:00:00`);return new Intl.DateTimeFormat(state.lang==='es'?'es-ES':'en-GB',{day:'numeric',month:'short',year:'numeric'}).format(d);};
  const collators = new Map();
  function sortKey(value) {
    const text = String(value ?? '').trimStart();
    return text.replace(/^\p{Quotation_Mark}[^\p{L}]*/u,'') || text;
  }
  function compareLabels(a,b) {
    if (!collators.has(state.lang)) collators.set(state.lang,new Intl.Collator(state.lang,{sensitivity:'base'}));
    return collators.get(state.lang).compare(sortKey(a),sortKey(b));
  }
  const standardCategory = (category) => {
    const key=norm(category);
    if(key==='conferences and lectures'||key==='conferences & lectures')return state.lang==='es'?'Conferencias y ponencias':category;
    if(key==='features and reports'||key==='features & reports')return state.lang==='es'?'Reportajes e informes':category;
    if(key==='documentaries')return state.lang==='es'?'Documentales':category;
    if(key==='interviews')return state.lang==='es'?'Entrevistas':category;
    if(key==='other')return state.lang==='es'?'Otros':category;
    return category;
  };

  function applyLanguage() {
    document.documentElement.lang=state.lang;
    $$('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
    $$('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
    $$('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
    $('#languageSelect').value=state.lang;
    $('#mobileLanguageSelect').value=state.lang;
    $('#menuToggle').setAttribute('aria-label',t($('#mobileNav').hidden?'openMenu':'closeMenu'));
    buildEventList();
    render();
  }
  function fillOptions(selector, values, placeholderKey, labelFor = standardCategory) {
    const select=$(selector), current=select.value;
    select.replaceChildren(new Option(t(placeholderKey),''));
    [...new Set(values.filter(Boolean))].map(value=>new Option(labelFor(value),value))
      .sort((a,b)=>compareLabels(a.text,b.text)).forEach(option=>select.add(option));
    if([...select.options].some(o=>o.value===current))select.value=current;
  }
  function fillCategoryOptions() {
    fillOptions('#categoryFilter',state.all.map(categoryCanonical),'allCategories',
      key=>categoryOf(state.all.find(item=>categoryCanonical(item)===key)));
  }
  function fillEventOptions() {
    fillOptions('#eventFilter',state.all.map(eventCanonical),'allEvents',
      key=>eventOf(state.all.find(item=>eventCanonical(item)===key)));
  }
  function populateFilters() {
    fillCategoryOptions();
    fillEventOptions();
    fillOptions('#videoLanguageFilter',state.all.map(v=>v.language),'anyLanguage');
    fillOptions('#channelFilter',state.all.map(v=>val(v.channel_name,v.channel,'')),'allChannels');
  }
  function textIndex(video) {
    return norm([video.catalogue_title,video.title,video.original_youtube_title,video.channel_name,video.description,video.description_es,video.topic,video.historical_period,video.period,video.location,video.language,categoryCanonical(video),categoryOf(video),eventCanonical(video),eventOf(video),...termCanonical(video,'keywords'),...termLocalized(video,'keywords'),...termCanonical(video,'tags'),...termLocalized(video,'tags')].filter(Boolean).join(' '));
  }
  function matches(video) {
    const q=norm($('#searchInput').value.trim());
    if(q&&!textIndex(video).includes(q))return false;
    const filters=state.appliedFilters;
    if(filters.category&&categoryCanonical(video)!==filters.category)return false;
    if(filters.event&&eventCanonical(video)!==filters.event)return false;
    if(filters.language&&video.language!==filters.language)return false;
    if(filters.channel&&val(video.channel_name,video.channel,'')!==filters.channel)return false;
    const ranges=[[filters.uploadFrom,filters.uploadTo,uploadDate(video)],[filters.addedFrom,filters.addedTo,addedDate(video)]];
    for(const [lo,hi,date] of ranges){const d=dateValue(date);if(lo&&(!d||d<lo))return false;if(hi&&(!d||d>hi))return false;}
    return true;
  }
  function sortedVideos() {
    const mode=$('#sortSelect').value;
    return state.all.filter(matches).sort((a,b)=>{
      if(mode.startsWith('catalogue')) return compareAdded(a,b,mode==='catalogue_asc');
      const getDate=v=>dateValue(uploadDate(v));
      if(mode==='title_asc'||mode==='title_desc'){const cmp=compareLabels(titleOf(a),titleOf(b));return mode==='title_desc'?-cmp:cmp;}
      const da=getDate(a),db=getDate(b);if(!da&&!db)return 0;if(!da)return 1;if(!db)return -1;const cmp=da.localeCompare(db);return mode.endsWith('_asc')?cmp:-cmp;
    });
  }
  function node(tag, className, text) {const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
  const eventPageSize = 12;
  let eventLimit = eventPageSize;
  function filterEventList() {
    const query = norm($('#eventSearch').value.trim());
    let count = 0;
    for (const item of $('#eventList').children) {
      const matchesQuery = item.dataset.search.includes(query);
      item.hidden = !matchesQuery || count >= eventLimit;
      if (matchesQuery) count++;
    }
    $('#eventTotal').textContent = count ? count+' '+(count===1?(state.lang==='es'?'evento':'event'):t('events').toLowerCase()) : t('noEvents');
    $('#moreEventsWrap').hidden = count <= eventLimit;
    $('#events .section-up').hidden = eventLimit === eventPageSize;
    $('#resetEvents').hidden = !$('#eventSearch').value && eventLimit === eventPageSize;
    $('#resetEvents').textContent = state.lang==='es'?'Restablecer':'Reset';
  }
  function buildEventList() {
    const groups = new Map();
    for (const video of state.all) {
      const key = eventCanonical(video);
      if (!key) continue;
      if (!groups.has(key)) groups.set(key,{key,label:eventOf(video),count:0});
      groups.get(key).count++;
    }
    const events = [...groups.values()].sort((a,b)=>compareLabels(a.label,b.label));
    $('#eventList').replaceChildren(...events.map(({key,label,count})=>{
      const item = node('li');
      item.dataset.search = norm(label+' '+key);
      const button = node('button','event-entry');
      button.type = 'button';
      button.append(node('span','',label),node('span','event-size',count===1?t('videoCountOne'):t('videoCountMany').replace('{count}',count)));
      button.addEventListener('click',()=>{
        $('#filterDetails').open = false;
        const params = new URLSearchParams({event:key});
        readSelection(params);
        history.replaceState(null,'','?'+params.toString());
        render();
        $('#collectionTitle').focus({preventScroll:true});
        $('#collectionTitle').scrollIntoView({block:'start'});
      });
      item.append(button);
      return item;
    }));
    filterEventList();
  }
  function applyEventFilter(eventName) {
    $('#eventFilter').value=eventName;
    state.appliedFilters.event=eventName;
    state.shown=state.pageSize;
    render();
    $('#collectionTitle').scrollIntoView({block:'start'});
  }
  function makeCard(video) {
    const card=node('article','video-card');
    const play=node('button','card-play');play.type='button';play.setAttribute('aria-label',state.lang==='es'?`Reproducir ${titleOf(video)}`:`Play ${titleOf(video)}`);play.addEventListener('click',()=>openPlayer(video,play));
    const image=node('div','card-image');image.setAttribute('aria-hidden','true');
    const placeholder=node('span','thumb-placeholder','ANCIENT WORLDS');image.append(placeholder);
    const src=val(video.thumbnail_url,video.thumbnail);
    if(src&&state.mediaConsent==='allow'){try{const url=new URL(src,location.href);if(url.protocol==='https:'&&(url.hostname==='i.ytimg.com'||url.hostname.endsWith('.ytimg.com'))){const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.alt='';img.src=url.href;img.addEventListener('load',()=>placeholder.remove(),{once:true});img.addEventListener('error',()=>img.remove(),{once:true});image.prepend(img);}}catch{}}
    image.append(node('span','play-indicator','▶'));play.append(image);
    const body=node('div','card-body');
    const category=categoryOf(video);if(category)body.append(node('p','card-category',category));const tags=termLocalized(video,'tags');if(tags.length)body.append(node('p','card-tags',tags.join(' · ')));
    const eventName=eventOf(video);if(eventName){const eventButton=node('button','card-event',`${state.lang==='es'?'Evento':'Event'}: ${eventName} ↗`);eventButton.type='button';eventButton.addEventListener('click',event=>{event.stopPropagation();applyEventFilter(eventCanonical(video));});body.append(eventButton);}
    const titleButton=node('button','card-title-button',titleOf(video)||'Untitled video');titleButton.type='button';titleButton.setAttribute('aria-label',state.lang==='es'?`Reproducir ${titleOf(video)}`:`Play ${titleOf(video)}`);titleButton.addEventListener('click',()=>openPlayer(video,titleButton));body.append(titleButton);
    body.append(node('p','card-channel',val(video.channel_name,video.channel,'')));
    body.append(node('p','card-date',displayDate(uploadDate(video))));
    const report=node('button','card-report',t('reportLink'));report.type='button';report.addEventListener('click',event=>{event.stopPropagation();openFeedbackForm('report',video,report);});body.append(report);
    card.addEventListener('click',event=>{if(!event.target.closest('button'))openPlayer(video,play);});card.append(play,body);return card;
  }
  function shelf(titleKey, eyebrowKey, videos, id, filterSelector='', filterValue='') {
    const section=node('section','shelf category-shelf');section.id=id;
    const heading=node('div','shelf-heading'),titles=node('div');titles.append(node('p','eyebrow',t(eyebrowKey)),node('h3','',t(titleKey)));
    const controls=node('div','shelf-controls'),carousel=node('div','carousel');carousel.dataset.shelf=id;
    const left=node('button','carousel-arrow','‹'),right=node('button','carousel-arrow','›');left.type=right.type='button';left.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la izquierda':'Scroll left');right.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la derecha':'Scroll right');
    left.addEventListener('click',()=>carousel.scrollBy({left:-carousel.clientWidth*.8,behavior:'smooth'}));right.addEventListener('click',()=>carousel.scrollBy({left:carousel.clientWidth*.8,behavior:'smooth'}));controls.append(left,right);heading.append(titles,controls);videos.slice(0,12).forEach(v=>carousel.append(makeCard(v)));section.append(heading,carousel);
    if(filterValue&&videos.length>12){const more=node('button','view-category',state.lang==='es'?`Ver los ${videos.length} vídeos →`:`View all ${videos.length} videos →`);more.type='button';more.addEventListener('click',()=>{const select=$(filterSelector);select.value=filterValue;const field=filterSelector==='#eventFilter'?'event':'category';state.appliedFilters[field]=filterValue;state.shown=state.pageSize;render();$('#searchResults').scrollIntoView({behavior:'smooth',block:'start'});});section.append(more);}
    return section;
  }
  function setCount(n, filtered) {$('#archiveCount').textContent=filtered?(n===1?t('resultOne'):t('resultMany').replace('{count}',n)):(n===1?t('videoCountOne'):t('videoCountMany').replace('{count}',n));}
  function addCarouselArrows(section) {
    const carousel=section.querySelector('.carousel'),controls=section.querySelector('.shelf-controls');
    if(!carousel||!controls)return;
    controls.replaceChildren();
    const left=node('button','carousel-arrow','‹'),right=node('button','carousel-arrow','›');
    left.type=right.type='button';
    left.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la izquierda':'Scroll left');
    right.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la derecha':'Scroll right');
    left.addEventListener('click',()=>carousel.scrollBy({left:-carousel.clientWidth*.8,behavior:'smooth'}));
    right.addEventListener('click',()=>carousel.scrollBy({left:carousel.clientWidth*.8,behavior:'smooth'}));
    const update=()=>{left.disabled=carousel.scrollLeft<=1;right.disabled=carousel.scrollLeft+carousel.clientWidth>=carousel.scrollWidth-1;};
    carousel.addEventListener('scroll',update,{passive:true});
    controls.append(left,right);requestAnimationFrame(update);
  }
  const filterFields={category:'#categoryFilter',event:'#eventFilter',language:'#videoLanguageFilter',channel:'#channelFilter',uploadFrom:'#uploadFrom',uploadTo:'#uploadTo',addedFrom:'#addedFrom',addedTo:'#addedTo'};
  const defaultSort = 'catalogue_desc';
  let shareTimer;
  function selectionParams() {
    const params = new URLSearchParams();
    const query = $('#searchInput').value.trim();
    if (query) params.set('q',query);
    for (const [key,value] of Object.entries(state.appliedFilters)) {
      if (value) params.set(key,value);
    }
    const sort = $('#sortSelect').value;
    if (sort !== defaultSort) params.set('sort',sort);
    return params;
  }
  function activeFilters() {
    return selectionParams().size > 0;
  }
  function readSelection(params) {
    $('#searchInput').value = params.get('q') || '';
    const sort = $('#sortSelect');
    sort.value = params.get('sort') || defaultSort;
    if (!sort.value) sort.value = defaultSort;
    for (const [key,selector] of Object.entries(filterFields)) {
      const field = $(selector);
      field.value = params.get(key) || '';
      if (!field.value) field.value = '';
      state.appliedFilters[key] = field.value;
    }
    state.shown = state.pageSize;
  }
  function shareLabel() {
    $('#shareLabel').textContent = state.lang==='es'?'Compartir selección':'Share selection';
  }
  async function copySelection() {
    const url = new URL(location.pathname,location.origin);
    url.search = selectionParams().toString();
    try {
      await navigator.clipboard.writeText(url.href);
      clearTimeout(shareTimer);
      $('#shareLabel').textContent = state.lang==='es'?'Enlace copiado':'Link copied';
      shareTimer = setTimeout(shareLabel,2200);
    } catch {
      window.prompt(state.lang==='es'?'Copia el enlace de la selección':'Copy the selection link',url.href);
    }
  }
  function render() {
    if(!$('#searchResults'))return;
    const filtered=activeFilters(), results=sortedVideos(), shelves=$('#shelves'), resultsNode=$('#searchResults');
    $('#selectionActions').hidden = !filtered;
    $('#resetSelection').hidden = !filtered;
    shareLabel();
    $('#resetSelection').textContent = state.lang==='es'?'Restablecer':'Reset';
    populateFilters();setCount(filtered?results.length:state.all.length,filtered);
    const filterN=Object.values(state.appliedFilters).filter(Boolean).length;
    $('#filterCount').hidden=!filterN;$('#filterCount').textContent=filterN;
    $('#emptyState').hidden=state.all.length>0||!state.catalogueFailed;
    $('#moreVideosWrap').hidden = !filtered || results.length <= state.shown;
    if(filtered){shelves.hidden=true;resultsNode.hidden=false;resultsNode.replaceChildren();results.slice(0,state.shown).forEach(v=>resultsNode.append(makeCard(v)));$('#emptyState').hidden=results.length>0||(!state.all.length&&!state.catalogueFailed);$('#emptyState').querySelector('h3').textContent=state.catalogueFailed?t('catalogueError'):t('noMatches');$('#emptyState').querySelector('p:last-child').textContent='';$('#resultsEnd').hidden=results.length===0||results.length>state.shown;return;}
    shelves.hidden=false;resultsNode.hidden=true;$('#resultsEnd').hidden=true;
    const featured=state.all.filter(v=>v.featured===true||v.featured===1||v.featured==='1');
    const recent=[...state.all].sort(compareAdded).slice(0,12);
    const newestUploads=state.all.filter(video=>uploadTime(video)>0).sort((a,b)=>uploadTime(b)-uploadTime(a)).slice(0,12);
    const featuredShelf=$('#featuredShelf'),recentShelf=$('#recentShelf'),uploadShelf=$('#uploadShelf');
    featuredShelf.hidden=!featured.length;recentShelf.hidden=!recent.length;uploadShelf.hidden=!newestUploads.length;
    if(featured.length){const c=$('[data-shelf="featured"]');c.replaceChildren(...featured.slice(0,12).map(makeCard));addCarouselArrows(featuredShelf);}
    if(recent.length){$('[data-shelf="recent"]').replaceChildren(...recent.map(makeCard));addCarouselArrows(recentShelf);}
    if(newestUploads.length){$('[data-shelf="upload"]').replaceChildren(...newestUploads.map(makeCard));addCarouselArrows(uploadShelf);}
    $('#eventShelves').replaceChildren();
    $('#categoryShelves').replaceChildren();
  }
  function hasUserFilters(){return activeFilters();}
  function openDialog(dialog, focusElement) {if(!dialog.open){state.focusBeforeDialog=focusElement||document.activeElement;dialog.showModal();document.body.classList.add('dialog-open');const first=dialog.querySelector('button,[href]');first?.focus();}}
  function closeDialog(dialog) {if(dialog.open)dialog.close();document.body.classList.remove('dialog-open');state.focusBeforeDialog?.focus?.();state.focusBeforeDialog=null;}
  function fitPlayer() {
    const dialog = $('#playerDialog');
    if (!dialog.open) return;
    const panel = $('.player-window', dialog);
    const title = $('#playerTitle');
    const frame = $('.player-frame-wrap', panel);
    title.style.fontSize = '';
    frame.style.maxWidth = '';
    const lines = dialog.clientHeight <= 520 ? 2 : panel.clientWidth < 480 ? 4 : 2;
    const style = getComputedStyle(title);
    for (let size = parseFloat(style.fontSize); size > 15; size--) {
      const lineHeight = parseFloat(style.lineHeight);
      if (title.offsetHeight <= lineHeight + 1 ||
          (title.offsetHeight <= lines * lineHeight + 1 && panel.scrollHeight <= panel.clientHeight)) break;
      title.style.fontSize = (size - 1) + 'px';
    }
    // Reserve the measured header and footer, keeping the video at 16:9.
    const excess = panel.scrollHeight - panel.clientHeight;
    if (excess > 0) {
      const height = Math.max(150, frame.getBoundingClientRect().height - excess - 1);
      frame.style.maxWidth = Math.floor(height * 16 / 9) + 'px';
    }
  }
  function openPlayer(video, opener) {
    const id=String(videoId(video)||'');const iframe=$('#youtubePlayer'), direct=$('#youtubeDirectLink');state.currentVideoId=/^[A-Za-z0-9_-]{11}$/.test(id)?id:'';
    $('#playerTitle').textContent=titleOf(video)||'Untitled video';
    const eventButton = $('#playerEvent');
    const eventName = eventOf(video);
    eventButton.hidden = !eventName;
    eventButton.textContent = eventName ? (state.lang === 'es' ? 'Evento: ' : 'Event: ') + eventName + ' ↗' : '';
    eventButton.onclick = eventName ? () => {
      closeDialog($('#playerDialog'));
      applyEventFilter(eventCanonical(video));
    } : null;
    const channelLink=$('#playerChannel'),channelName=val(video.channel_name,video.channel,''),channelId=String(video.channel_id||'').trim();
    channelLink.textContent=channelName;
    if(channelName&&/^UC[A-Za-z0-9_-]{22}$/.test(channelId)){channelLink.href=`https://www.youtube.com/channel/${channelId}`;channelLink.hidden=false;}
    else{channelLink.removeAttribute('href');channelLink.hidden=!channelName;}
    direct.href=`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
    const safeId=/^[A-Za-z0-9_-]{11}$/.test(id);
    $('#playerUnavailable').hidden=safeId&&state.mediaConsent==='allow';
    $('#playerConsentCopy').hidden=state.mediaConsent==='allow'||!safeId;
    $('#playerAllowMedia').hidden=state.mediaConsent==='allow'||!safeId;
    $('#playerUnavailableNote').hidden=state.mediaConsent!=='allow';
    iframe.hidden=!safeId||state.mediaConsent!=='allow';iframe.src=safeId&&state.mediaConsent==='allow'?`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`:'';
    openDialog($('#playerDialog'),opener);
    fitPlayer();
    window.addEventListener('resize', fitPlayer);
    document.fonts.ready.then(fitPlayer);
    $('#playerDialog').addEventListener('close',()=>window.removeEventListener('resize',fitPlayer),{once:true});
    const close=()=>{iframe.src='about:blank';iframe.hidden=false;$('#playerUnavailable').hidden=true;state.currentVideoId='';};
    const dialog=$('#playerDialog');dialog.addEventListener('close',close,{once:true});
  }
  function configuredForm(kind) {
    const config=window.AWA_FORMS||{};const candidate=kind==='suggestion'?config.suggestionUrl:config.brokenLinkUrl;
    try {const url=new URL(candidate||'');if(url.protocol==='https:'&&(url.hostname==='forms.gle'||url.hostname==='docs.google.com'&&url.pathname.startsWith('/forms/')))return {url,config};} catch {}
    return {url:null,config};
  }
  function openFeedbackForm(kind, video, opener) {
    const {url,config}=configuredForm(kind);
    if(url){
      if(kind==='report'&&video){const videoIdField=String(config.brokenLinkVideoUrlEntry||'');const titleField=String(config.brokenLinkVideoTitleEntry||'');if(/^\d+$/.test(videoIdField))url.searchParams.set(`entry.${videoIdField}`,val(video.youtube_url,video.youtube_video_id?`https://www.youtube.com/watch?v=${video.youtube_video_id}`:''));if(/^\d+$/.test(titleField))url.searchParams.set(`entry.${titleField}`,titleOf(video));}
      window.open(url.href,'_blank','noopener,noreferrer');return;
    }
    $('#noticeTitle').textContent=t('formNotConnectedTitle');
    let copy=t(kind==='suggestion'?'suggestionFormNotConfigured':'reportFormNotConfigured');
    if(kind==='report'&&video)copy+=`\n\n${t('reportForVideo')}: ${titleOf(video)}`;
    $('#noticeCopy').textContent=copy;openDialog($('#noticeDialog'),opener);
  }
  function connectControls() {
    $$('.section-up').forEach(button=>button.addEventListener('click',()=>{
      const section = button.closest('.discovery');
      section.querySelector('h2').focus({preventScroll:true});
      section.scrollIntoView({block:'start'});
    }));
    const saveMediaChoice=allow=>{state.mediaConsent=allow?'allow':'deny';try{localStorage.setItem('awa-external-media-consent',state.mediaConsent);}catch{}$('#cookieBanner').hidden=true;$('#cookieOptions').hidden=true;render();};
    const openCookieSettings=()=>{$('#cookieBanner').hidden=false;$('#cookieOptions').hidden=true;$('#cookieMediaToggle').checked=state.mediaConsent==='allow';$('#cookieBanner').scrollIntoView({block:'nearest'});};
    $('#cookieAllow').addEventListener('click',()=>saveMediaChoice(true));$('#cookieReject').addEventListener('click',()=>saveMediaChoice(false));$('#cookieConfigure').addEventListener('click',()=>{$('#cookieOptions').hidden=false;$('#cookieMediaToggle').checked=state.mediaConsent==='allow';});$('#cookieSave').addEventListener('click',()=>saveMediaChoice($('#cookieMediaToggle').checked));$('#cookieSettings').addEventListener('click',openCookieSettings);
    $('#playerAllowMedia').addEventListener('click',()=>{saveMediaChoice(true);const id=state.currentVideoId;if(id){const iframe=$('#youtubePlayer');$('#playerUnavailable').hidden=true;iframe.hidden=false;iframe.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;}});
    const changeLanguage=e=>{state.lang=e.target.value==='es'?'es':'en';try{localStorage.setItem('awa-language',state.lang);}catch{}applyLanguage();};
    $('#languageSelect').addEventListener('change',changeLanguage);$('#mobileLanguageSelect').addEventListener('change',changeLanguage);
    $('#menuToggle').addEventListener('click',()=>{const nav=$('#mobileNav');nav.hidden=!nav.hidden;$('#menuToggle').setAttribute('aria-expanded',String(!nav.hidden));$('#menuToggle').setAttribute('aria-label',t(nav.hidden?'openMenu':'closeMenu'));});
    $$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>{$('#mobileNav').hidden=true;$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label',t('openMenu'));}));
    const closeOnOutside=event=>{const path=event.composedPath?.()||[],nav=$('#mobileNav'),toggle=$('#menuToggle'),filters=$('#filterDetails');if(!nav.hidden&&!path.includes(nav)&&!path.includes(toggle)){nav.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',t('openMenu'));}if(filters.open&&!path.includes(filters))filters.open=false;};
    document.addEventListener('pointerdown',closeOnOutside);document.addEventListener('click',closeOnOutside);
    const showBookmark=async opener=>{if(navigator.bookmark&&typeof navigator.bookmark.add==='function'){try{await navigator.bookmark.add({url:location.href,title:document.title});return;}catch{}}const platform=String(navigator.userAgentData?.platform||navigator.platform||navigator.userAgent||'');const mac=/mac|iphone|ipad|ipod/i.test(platform);$$('.shortcut').forEach(row=>row.classList.toggle('shortcut-recommended',mac?row.dataset.platform==='mac':row.dataset.platform==='other'));openDialog($('#bookmarkDialog'),opener);};
    ['#bookmarkOpen','#mobileBookmarkOpen','#footerBookmark'].forEach(sel=>$(sel)?.addEventListener('click',e=>showBookmark(e.currentTarget)));
    ['#bookmarkDialog','#noticeDialog'].forEach(sel=>{const dialog=$(sel);dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog(dialog);});$$(`[data-close-dialog="${dialog.id}"]`,dialog).forEach(el=>el.addEventListener('click',()=>closeDialog(dialog)));});
    const player=$('#playerDialog');player.addEventListener('cancel',e=>{e.preventDefault();closeDialog(player);});$$('[data-close-player]',player).forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeDialog(player);}));
    $$('[data-feedback]').forEach(button=>button.addEventListener('click',()=>openFeedbackForm(button.dataset.feedback,null,button)));
    $('#searchForm').addEventListener('submit',e=>e.preventDefault());
    $('#eventSearch').addEventListener('input',()=>{
      eventLimit = eventPageSize;
      filterEventList();
    });
    $('#resetEvents').addEventListener('click',()=>{
      $('#eventSearch').value = '';
      eventLimit = eventPageSize;
      filterEventList();
      $('#eventSearch').focus({preventScroll:true});
    });
    $('#moreEvents').addEventListener('click',()=>{
      const firstNew = eventLimit;
      eventLimit += eventPageSize;
      filterEventList();
      $$('#eventList li:not([hidden]) button')[firstNew]?.focus({preventScroll:true});
    });
    $('#searchInput').addEventListener('input',()=>{state.shown=state.pageSize;render();});
    $('#shareSelection').addEventListener('click',copySelection);
    $('#resetSelection').addEventListener('click',()=>{
      readSelection(new URLSearchParams());
      const url = new URL(location.href);
      for (const key of ['q','sort',...Object.keys(filterFields)]) url.searchParams.delete(key);
      history.replaceState(null,'',url);
      render();
      $('#searchInput').focus({preventScroll:true});
    });
    $('#clearFilters').addEventListener('click',()=>{Object.values(filterFields).forEach(selector=>$(selector).value='');state.appliedFilters=Object.fromEntries(Object.keys(filterFields).map(key=>[key,'']));state.shown=state.pageSize;render();});
    const applyFilters=()=>{
      state.appliedFilters=Object.fromEntries(Object.entries(filterFields).map(([key,selector])=>[key,$(selector).value]));
      state.shown=state.pageSize;$('#filterDetails').open=false;render();
      $('#searchInput').scrollIntoView({block:'nearest'});
    };
    $('#applyFilters').addEventListener('click',applyFilters);
    $('#sortSelect').addEventListener('change',()=>{state.shown=state.pageSize;render();});
    $('#loadMore').addEventListener('click',()=>{state.shown+=state.pageSize;render();});
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#searchInput').focus();}});
  }
  function parseSemicolonCsv(text) {
    const source=String(text||'').replace(/^\uFEFF/,'');
    const rows=[];let row=[],cell='',quoted=false;
    for(let i=0;i<source.length;i++){
      const char=source[i];
      if(quoted){
        if(char==='"'&&source[i+1]==='"'){cell+='"';i++;}
        else if(char==='"')quoted=false;
        else cell+=char;
      } else if(char==='"'&&cell==='')quoted=true;
      else if(char===';'){row.push(cell);cell='';}
      else if(char==='\n'||char==='\r'){
        if(char==='\r'&&source[i+1]==='\n')i++;
        row.push(cell);cell='';
        if(row.some(value=>value.trim()!==''))rows.push(row);
        row=[];
      } else cell+=char;
    }
    if(quoted)throw new Error('Unclosed quoted field in video CSV');
    if(cell!==''||row.length){row.push(cell);if(row.some(value=>value.trim()!==''))rows.push(row);}
    if(!rows.length)return [];
    const headers=rows.shift().map(header=>header.trim().toLowerCase());
    if(headers.some(header=>!header)||new Set(headers).size!==headers.length)throw new Error('Invalid or duplicate video CSV headers');
    return rows.map(values=>Object.fromEntries(headers.map((header,index)=>[header,String(values[index]??'').trim()])));
  }
  function idFromYouTubeUrl(value) {
    try {
      const url=new URL(value);
      if(url.hostname==='youtu.be')return url.pathname.split('/').filter(Boolean)[0]||'';
      if(['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(url.hostname)){
        return url.searchParams.get('v')||url.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/)?.[1]||'';
      }
    } catch {}
    return '';
  }
  function csvVideos(text) {
    return parseSemicolonCsv(text).map(row=>{
      const rawId=(row.youtube_video_id||'').trim();
      const linkedId=idFromYouTubeUrl(row.youtube_url||'');
      const id=/^[A-Za-z0-9_-]{11}$/.test(rawId)?rawId:linkedId;
      const title=row.catalogue_title_en||row.catalogue_title||'';
      const featured=/^(1|true|yes|si|sí)$/i.test(row.featured||'');
      return {
        youtube_video_id:id,
        youtube_url:row.youtube_url||(id?`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`:''),
        catalogue_title:title,
        catalogue_title_en:row.catalogue_title_en||title,
        catalogue_title_es:row.catalogue_title_es||'',
        original_youtube_title:row.original_youtube_title||title,
        description:row.description||'',description_es:row.description_es||'',
        channel_name:row.channel_name||'',channel_id:row.channel_id||'',
        thumbnail_url:row.thumbnail_url||(id?`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`:''),
        category_en:row.category_en||'',category_es:row.category_es||'',
        language:row.language||'',event_en:row.event_en||'',event_es:row.event_es||'',
        youtube_upload_timestamp:row.youtube_upload_timestamp||'',catalogue_added_at:row.catalogue_added_at||'',
        tags_en:row.tags_en||'',tags_es:row.tags_es||'',keywords_en:row.keywords_en||'',keywords_es:row.keywords_es||'',
        featured,status:'PUBLISHED'
      };
    }).filter(video=>/^[A-Za-z0-9_-]{11}$/.test(video.youtube_video_id)&&Boolean(video.catalogue_title));
  }
  async function loadCatalogue() {
    try {
      const sitePath=location.pathname.endsWith('/')?location.pathname:`${location.pathname}/`;
      const catalogueUrl=new URL(`catalogue/videos.csv?t=${Date.now()}`,new URL(sitePath,location.origin));
      const response=await fetch(catalogueUrl,{cache:'no-store'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      state.all=csvVideos(await response.text());
      if(!state.all.length)throw new Error('The video CSV has no valid video rows');
      state.catalogueFailed=false;
      document.getElementById('stagingBanner').hidden=true;
      $('#emptyState').hidden=true;
    } catch {state.all=[];state.catalogueFailed=true;}
    const params = new URLSearchParams(location.search);
    const shared = ['q','sort',...Object.keys(filterFields)].some(key=>params.has(key));
    if (shared && !state.catalogueFailed) {
      populateFilters();
      readSelection(params);
    }
    render();
    buildEventList();
    if (location.hash==='#events') $('#events').scrollIntoView({behavior:'instant'});
    else if (shared && activeFilters()) $('#collectionTitle').scrollIntoView({behavior:'instant',block:'start'});
  }
  $('#year').textContent=String(new Date().getFullYear());
  $('#cookieBanner').hidden=Boolean(state.mediaConsent);
  connectControls();applyLanguage();loadCatalogue();
})();
