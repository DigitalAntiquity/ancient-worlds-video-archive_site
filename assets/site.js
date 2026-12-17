(() => {
  'use strict';

  const TEXT = {
    en: {
      reportForVideo:'Broken-link report for this video',stagingBanner:'PRIVATE STAGING PREVIEW · Draft and proposed changes are visible only on this computer.',
      skip:'Skip to content',navHome:'Home',navExplore:'Explore',bookmark:'Bookmark this website',language:'Language',openMenu:'Open menu',closeMenu:'Close menu',
      curated:'A CURATED COLLECTION',subtitle:'Lectures, Documentaries, Interviews, Discoveries and More from the Ancient Worlds',heroCopy:'Explore the histories, ideas and material cultures that shaped our world.',exploreCollection:'Explore the collection',playFeatured:'Play featured video',manualPolicy:'New videos are added exclusively through manual administrator actions or manually reviewed visitor suggestions. The catalogue never searches for or automatically imports new uploads from YouTube or any other site. Videos are not stored; the archive only links to them.',theArchive:'THE ARCHIVE',collection:'Explore the collection',filters:'Filters',searchLabel:'Search the archive',searchPlaceholder:'Search titles, people, places, keywords…',category:'Category',allCategories:'All categories',languageFilter:'Video language',anyLanguage:'Any language',tag:'Tag',allTags:'All tags',keyword:'Keyword',allKeywords:'All keywords',topic:'Topic',allTopics:'All topics',period:'Historical period',allPeriods:'All periods',location:'Location',allLocations:'All locations',uploadFrom:'YouTube upload from',uploadTo:'YouTube upload to',addedFrom:'Added to catalogue from',addedTo:'Added to catalogue to',clearFilters:'Clear filters',sortBy:'Sort by',sortRecent:'Recently added',sortOldAdded:'Earliest added',sortUploadNew:'Newest uploads',sortUploadOld:'Oldest uploads',sortTitleAZ:'Title A–Z',sortTitleZA:'Title Z–A',editorsSelection:"EDITOR'S SELECTION",featured:'Featured',freshFromArchive:'FRESH FROM THE ARCHIVE',recentlyAdded:'Recently added',awaitingStories:'A LIVING ARCHIVE',emptyTitle:'The collection is taking shape',emptyCopy:'There are no published videos to show just yet. Check back as this curated archive grows.',endOfResults:'You have reached the end of the collection.',helpBuild:'HELP BUILD THE ARCHIVE',foundSomething:'Have you found something that is not in the collection?',shareDiscovery:'Share a discovery or let us know if a video is no longer available.',suggestVideo:'Suggest a video',reportLink:'Report a broken link',footerNote:'A curated, human-led archive. Never automatically discovered.',nowPlaying:'NOW PLAYING',closePlayer:'Close player',closeDialog:'Close dialog',embedUnavailable:'This video may be unavailable, private or restricted from embedding.',watchOnYoutube:'Open on YouTube ↗',playerHint:'If playback is unavailable or restricted, open the video directly on YouTube:',keepClose:'KEEP THE ARCHIVE CLOSE',bookmarkHelpTitle:'Save this archive for later',bookmarkHelpCopy:"Your browser does not allow this page to add a bookmark automatically. Use your browser's bookmark or favourites menu, or press:",windowsLinux:'Windows / Linux',bookmarkMenuHint:'You can also choose “Bookmark” or “Add to favourites” from your browser menu.',formLinkStatus:'VISITOR FEEDBACK',formNotConnectedTitle:'Feedback form not connected yet',suggestionFormNotConfigured:'The Google Form for video suggestions has not been connected yet. Suggestions are reviewed manually and submission does not guarantee publication.',reportFormNotConfigured:'The Google Form for broken-link reports has not been connected yet.',comingSoon:'COMING IN A LATER PHASE',loading:'Loading the public catalogue…',catalogueError:'The catalogue could not be loaded right now. Please try again later.',videoCountOne:'1 video',videoCountMany:'{count} videos',resultOne:'1 result',resultMany:'{count} results',noMatches:'No videos match these search criteria.',dateUnavailable:'Upload date unavailable',uncategorized:'Uncategorised',loadMore:'Load more',suggestComingTitle:'Suggest a video',suggestComingCopy:'Visitor suggestion forms and review are planned for a later phase. New videos are added only after manual administrator review.',reportComingTitle:'Report a broken link',reportComingCopy:'Broken-link reporting and review are planned for a later phase.',
      },
    es: {
      reportForVideo:'Aviso de enlace roto para este vídeo',stagingBanner:'VISTA PREVIA PRIVADA · Los borradores y cambios propuestos solo se ven en este equipo.',
      skip:'Saltar al contenido',navHome:'Inicio',navExplore:'Explorar',bookmark:'Guardar esta web en favoritos',language:'Idioma',openMenu:'Abrir menú',closeMenu:'Cerrar menú',
      curated:'UNA COLECCIÓN SELECCIONADA',subtitle:'Conferencias, documentales, entrevistas, descubrimientos y más sobre los mundos antiguos',heroCopy:'Explora las historias, ideas y culturas materiales que dieron forma a nuestro mundo.',exploreCollection:'Explorar la colección',playFeatured:'Reproducir vídeo destacado',manualPolicy:'Los vídeos nuevos se añaden exclusivamente mediante acciones manuales del administrador o sugerencias de visitantes revisadas manualmente. El catálogo nunca busca ni importa automáticamente nuevas subidas de YouTube ni de otro sitio. Los vídeos tampoco se almacenan, sino que solo se enlazan.',theArchive:'EL ARCHIVO',collection:'Explora la colección',filters:'Filtros',searchLabel:'Buscar en el archivo',searchPlaceholder:'Busca títulos, personas, lugares, palabras clave…',category:'Categoría',allCategories:'Todas las categorías',languageFilter:'Idioma del vídeo',anyLanguage:'Cualquier idioma',tag:'Etiqueta',allTags:'Todas las etiquetas',keyword:'Palabra clave',allKeywords:'Todas las palabras clave',topic:'Tema',allTopics:'Todos los temas',period:'Periodo histórico',allPeriods:'Todos los periodos',location:'Lugar',allLocations:'Todos los lugares',uploadFrom:'Subido a YouTube desde',uploadTo:'Subido a YouTube hasta',addedFrom:'Añadido al catálogo desde',addedTo:'Añadido al catálogo hasta',clearFilters:'Borrar filtros',sortBy:'Ordenar por',sortRecent:'Añadidos recientemente',sortOldAdded:'Añadidos hace más tiempo',sortUploadNew:'Subidas más recientes',sortUploadOld:'Subidas más antiguas',sortTitleAZ:'Título A–Z',sortTitleZA:'Título Z–A',editorsSelection:'SELECCIÓN EDITORIAL',featured:'Destacados',freshFromArchive:'RECIENTES DEL ARCHIVO',recentlyAdded:'Añadidos recientemente',awaitingStories:'UN ARCHIVO VIVO',emptyTitle:'La colección está tomando forma',emptyCopy:'Todavía no hay vídeos publicadas. Vuelve pronto para descubrir cómo crece este archivo seleccionado.',endOfResults:'Has llegado al final de la colección.',helpBuild:'AYÚDANOS A CREAR EL ARCHIVO',foundSomething:'¿Has encontrado algo que no esté en la colección?',shareDiscovery:'Comparte un descubrimiento o avísanos si un vídeo ya no está disponible.',suggestVideo:'Sugerir un vídeo',reportLink:'Informar de un enlace roto',footerNote:'Un archivo seleccionado por personas. Nunca recopila vídeos automáticamente.',nowPlaying:'REPRODUCIENDO',closePlayer:'Cerrar reproductor',closeDialog:'Cerrar diálogo',embedUnavailable:'Este vídeo puede no estar disponible, ser privado o tener restringida la inserción.',watchOnYoutube:'Abrir en YouTube ↗',playerHint:'Si la reproducción no está disponible o está restringida, abre el vídeo directamente en YouTube:',keepClose:'TEN EL ARCHIVO A MANO',bookmarkHelpTitle:'Guarda este archivo para más tarde',bookmarkHelpCopy:'Tu navegador no permite que esta página añada marcadores automáticamente. Usa el menú de marcadores o favoritos, o pulsa:',windowsLinux:'Windows / Linux',bookmarkMenuHint:'También puedes elegir «Añadir a marcadores» o «Añadir a favoritos» en el menú del navegador.',formLinkStatus:'SUGERENCIAS Y AVISOS',formNotConnectedTitle:'Formulario todavía no conectado',suggestionFormNotConfigured:'El formulario de Google para sugerir vídeos aún no está conectado. Las sugerencias se revisan manualmente y enviarlas no garantiza su publicación.',reportFormNotConfigured:'El formulario de Google para informar de enlaces rotos aún no está conectado.',comingSoon:'DISPONIBLE EN UNA FASE POSTERIOR',loading:'Cargando el catálogo público…',catalogueError:'No se ha podido cargar el catálogo ahora mismo. Inténtalo de nuevo más tarde.',videoCountOne:'1 vídeo',videoCountMany:'{count} vídeos',resultOne:'1 resultado',resultMany:'{count} resultados',noMatches:'Ningún vídeo coincide con estos criterios.',dateUnavailable:'Fecha de subida no disponible',uncategorized:'Sin categoría',loadMore:'Cargar más',suggestComingTitle:'Sugerir un vídeo',suggestComingCopy:'Los formularios de sugerencias de visitantes y su revisión están previstos para una fase posterior. Cada vídeo nuevo se añade solo tras la revisión manual del administrador.',reportComingTitle:'Informar de un enlace roto',reportComingCopy:'El envío y la revisión de avisos de enlaces rotos están previstos para una fase posterior.',
    }
  };

  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  let savedLanguage='';try{savedLanguage=localStorage.getItem('awa-language')||'';}catch{}
  const state = { lang: savedLanguage === 'es' ? 'es' : 'en', all: [], shown: 24, pageSize: 24, featured: null, focusBeforeDialog: null, catalogueFailed: false };
  const t = key => TEXT[state.lang][key] || TEXT.en[key] || key;
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
  const val = (...values) => values.find(value => value !== undefined && value !== null && value !== '');
  const list = value => Array.isArray(value) ? value : (value == null || value === '' ? [] : String(value).split(/[,;|]/).map(s=>s.trim()).filter(Boolean));
  const videoId = video => val(video.youtube_video_id, video.youtube_id, video.video_id, video.id);
  const titleOf = video => val(video.catalogue_title, video.title, video.original_youtube_title, '');
  const categoryOf = video => val(video.category, video.category_name, video.category_label, '');
  const uploadDate = video => val(video.youtube_upload_timestamp, video.youtube_upload_date, video.upload_date, video.youtube_upload_api_value, '');
  const addedDate = video => val(video.catalogue_added_at, video.added_at, video.catalogue_date, '');
  const dateValue = value => { if (!value) return ''; const d=new Date(value); return Number.isNaN(d.getTime()) ? String(value).slice(0,10) : d.toISOString().slice(0,10); };
  const displayDate = value => {const normalized=dateValue(value);if(!normalized)return t('dateUnavailable');const d=new Date(`${normalized}T12:00:00`);return new Intl.DateTimeFormat(state.lang==='es'?'es-ES':'en-GB',{day:'numeric',month:'short',year:'numeric'}).format(d);};
  const unique = values => [...new Set(values.flatMap(list).filter(Boolean).map(v=>String(v)))].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'}));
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
    render();
  }
  function optionLabel(value) { return standardCategory(value); }
  function fillOptions(selector, values, placeholderKey) {
    const select=$(selector), current=select.value;
    select.replaceChildren(new Option(t(placeholderKey),''));
    unique(values).forEach(value=>select.add(new Option(optionLabel(value),value)));
    if([...select.options].some(o=>o.value===current))select.value=current;
  }
  function populateFilters() {
    fillOptions('#categoryFilter',state.all.map(categoryOf),'allCategories');
    fillOptions('#videoLanguageFilter',state.all.map(v=>v.language),'anyLanguage');
    fillOptions('#tagFilter',state.all.flatMap(v=>list(v.tags)),'allTags');
    fillOptions('#keywordFilter',state.all.flatMap(v=>list(v.keywords)),'allKeywords');
    fillOptions('#topicFilter',state.all.map(v=>v.topic),'allTopics');
    fillOptions('#periodFilter',state.all.map(v=>val(v.historical_period,v.period)),'allPeriods');
    fillOptions('#locationFilter',state.all.map(v=>v.location),'allLocations');
  }
  function textIndex(video) {
    return norm([video.catalogue_title,video.title,video.original_youtube_title,video.channel_name,video.description,video.topic,video.historical_period,video.period,video.location,video.language,categoryOf(video),...list(video.keywords),...list(video.tags)].filter(Boolean).join(' '));
  }
  function matches(video) {
    const q=norm($('#searchInput').value.trim());
    const exact={category:$('#categoryFilter').value,language:$('#videoLanguageFilter').value,tag:$('#tagFilter').value,keyword:$('#keywordFilter').value,topic:$('#topicFilter').value,period:$('#periodFilter').value,location:$('#locationFilter').value};
    if(q&&!textIndex(video).includes(q))return false;
    if(exact.category&&categoryOf(video)!==exact.category)return false;
    if(exact.language&&video.language!==exact.language)return false;
    if(exact.tag&&!list(video.tags).includes(exact.tag))return false;
    if(exact.keyword&&!list(video.keywords).includes(exact.keyword))return false;
    if(exact.topic&&video.topic!==exact.topic)return false;
    if(exact.period&&val(video.historical_period,video.period)!==exact.period)return false;
    if(exact.location&&video.location!==exact.location)return false;
    const ranges=[['#uploadFrom','#uploadTo',uploadDate(video)],['#addedFrom','#addedTo',addedDate(video)]];
    for(const [from,to,date] of ranges){const d=dateValue(date),lo=$(from).value,hi=$(to).value;if(lo&&(!d||d<lo))return false;if(hi&&(!d||d>hi))return false;}
    return true;
  }
  function sortedVideos() {
    const mode=$('#sortSelect').value;
    return state.all.filter(matches).sort((a,b)=>{
      const getDate=v=>mode.startsWith('catalogue')?dateValue(addedDate(v)):dateValue(uploadDate(v));
      if(mode==='title_asc'||mode==='title_desc'){const cmp=String(titleOf(a)).localeCompare(String(titleOf(b)),undefined,{sensitivity:'base'});return mode==='title_desc'?-cmp:cmp;}
      const da=getDate(a),db=getDate(b);if(!da&&!db)return 0;if(!da)return 1;if(!db)return -1;const cmp=da.localeCompare(db);return mode.endsWith('_asc')?cmp:-cmp;
    });
  }
  function node(tag, className, text) {const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
  function makeCard(video) {
    const card=node('article','video-card');
    const play=node('button','card-play');play.type='button';play.setAttribute('aria-label',state.lang==='es'?`Reproducir ${titleOf(video)}`:`Play ${titleOf(video)}`);play.addEventListener('click',()=>openPlayer(video,play));
    const image=node('div','card-image');image.setAttribute('aria-hidden','true');
    const placeholder=node('span','thumb-placeholder','ANCIENT WORLDS');image.append(placeholder);
    const src=val(video.thumbnail_url,video.thumbnail);
    if(src){try{const url=new URL(src,location.href);if(url.protocol==='https:'&&(url.hostname==='i.ytimg.com'||url.hostname.endsWith('.ytimg.com'))){const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.alt='';img.src=url.href;img.addEventListener('load',()=>placeholder.remove(),{once:true});img.addEventListener('error',()=>img.remove(),{once:true});image.prepend(img);}}catch{}}
    image.append(node('span','play-indicator','▶'));play.append(image);
    const body=node('div','card-body');
    const category=categoryOf(video);if(category)body.append(node('p','card-category',category));
    const titleButton=node('button','card-title-button',titleOf(video)||'Untitled video');titleButton.type='button';titleButton.setAttribute('aria-label',state.lang==='es'?`Reproducir ${titleOf(video)}`:`Play ${titleOf(video)}`);titleButton.addEventListener('click',()=>openPlayer(video,titleButton));body.append(titleButton);
    body.append(node('p','card-channel',val(video.channel_name,video.channel,'')));
    body.append(node('p','card-date',displayDate(uploadDate(video))));
    const report=node('button','card-report',t('reportLink'));report.type='button';report.addEventListener('click',event=>{event.stopPropagation();openFeedbackForm('report',video,report);});body.append(report);
    card.addEventListener('click',event=>{if(!event.target.closest('button'))openPlayer(video,play);});card.append(play,body);return card;
  }
  function shelf(titleKey, eyebrowKey, videos, id, categoryValue='') {
    const section=node('section','shelf category-shelf');section.id=id;
    const heading=node('div','shelf-heading'),titles=node('div');titles.append(node('p','eyebrow',t(eyebrowKey)),node('h3','',t(titleKey)));
    const controls=node('div','shelf-controls'),carousel=node('div','carousel');carousel.dataset.shelf=id;
    const left=node('button','carousel-arrow','‹'),right=node('button','carousel-arrow','›');left.type=right.type='button';left.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la izquierda':'Scroll left');right.setAttribute('aria-label',state.lang==='es'?'Desplazar hacia la derecha':'Scroll right');
    left.addEventListener('click',()=>carousel.scrollBy({left:-carousel.clientWidth*.8,behavior:'smooth'}));right.addEventListener('click',()=>carousel.scrollBy({left:carousel.clientWidth*.8,behavior:'smooth'}));controls.append(left,right);heading.append(titles,controls);videos.slice(0,12).forEach(v=>carousel.append(makeCard(v)));section.append(heading,carousel);
    if(categoryValue&&videos.length>12){const more=node('button','view-category',state.lang==='es'?`Ver los ${videos.length} vídeos →`:`View all ${videos.length} videos →`);more.type='button';more.addEventListener('click',()=>{const select=$('#categoryFilter');select.value=categoryValue;state.shown=state.pageSize;render();$('#filterDetails').open=true;$('#searchResults').scrollIntoView({behavior:'smooth',block:'start'});});section.append(more);}
    return section;
  }
  function setCount(n, filtered) {$('#archiveCount').textContent=filtered?(n===1?t('resultOne'):t('resultMany').replace('{count}',n)):(n===1?t('videoCountOne'):t('videoCountMany').replace('{count}',n));}
  function activeFilters() {
    return Boolean($('#searchInput').value.trim()||$('#categoryFilter').value||$('#videoLanguageFilter').value||$('#tagFilter').value||$('#keywordFilter').value||$('#topicFilter').value||$('#periodFilter').value||$('#locationFilter').value||$('#uploadFrom').value||$('#uploadTo').value||$('#addedFrom').value||$('#addedTo').value);
  }
  function render() {
    if(!$('#searchResults'))return;
    const filtered=activeFilters(), results=sortedVideos(), shelves=$('#shelves'), resultsNode=$('#searchResults');
    populateFilters();setCount(state.all.length,filtered);
    const filterN=[$('#categoryFilter').value,$('#videoLanguageFilter').value,$('#tagFilter').value,$('#keywordFilter').value,$('#topicFilter').value,$('#periodFilter').value,$('#locationFilter').value,$('#uploadFrom').value,$('#uploadTo').value,$('#addedFrom').value,$('#addedTo').value].filter(Boolean).length;
    $('#filterCount').hidden=!filterN;$('#filterCount').textContent=filterN;
    $('#emptyState').hidden=state.all.length>0||!state.catalogueFailed;
    if(filtered){shelves.hidden=true;resultsNode.hidden=false;resultsNode.replaceChildren();results.slice(0,state.shown).forEach(v=>resultsNode.append(makeCard(v)));$('#loadMore').hidden=results.length<=state.shown;$('#emptyState').hidden=results.length>0||(!state.all.length&&!state.catalogueFailed);$('#emptyState').querySelector('h3').textContent=state.catalogueFailed?t('catalogueError'):t('noMatches');$('#emptyState').querySelector('p:last-child').textContent='';$('#resultsEnd').hidden=results.length===0||results.length>state.shown;return;}
    shelves.hidden=false;resultsNode.hidden=true;$('#loadMore').hidden=true;$('#resultsEnd').hidden=true;
    const featured=state.all.filter(v=>v.featured===true||v.featured===1||v.featured==='1');
    const recent=[...state.all].sort((a,b)=>{const da=dateValue(addedDate(a)),db=dateValue(addedDate(b));if(!da)return 1;if(!db)return -1;return db.localeCompare(da);}).slice(0,12);
    const featuredShelf=$('#featuredShelf'),recentShelf=$('#recentShelf');
    featuredShelf.hidden=!featured.length;recentShelf.hidden=!recent.length;
    if(featured.length){const c=$('[data-shelf="featured"]');c.replaceChildren(...featured.slice(0,12).map(makeCard));state.featured=featured[0];$('#heroPlay').hidden=false;$('#heroPlay').onclick=()=>openPlayer(state.featured,$('#heroPlay'));}else{$('#heroPlay').hidden=true;state.featured=null;}
    if(recent.length){$('[data-shelf="recent"]').replaceChildren(...recent.map(makeCard));}
    const target=$('#categoryShelves');target.replaceChildren();
    const categories=unique(state.all.map(categoryOf));categories.forEach((category,index)=>{const categoryVideos=state.all.filter(v=>categoryOf(v)===category);target.append(shelf('category',standardCategory(category),categoryVideos,`category-${index}`,category));const eyebrow=$(`#category-${index} .eyebrow`);eyebrow.textContent=state.lang==='es'?'POR CATEGORÍA':'BY CATEGORY';});
  }
  function hasUserFilters(){return activeFilters();}
  function openDialog(dialog, focusElement) {if(!dialog.open){state.focusBeforeDialog=focusElement||document.activeElement;dialog.showModal();document.body.classList.add('dialog-open');const first=dialog.querySelector('button,[href]');first?.focus();}}
  function closeDialog(dialog) {if(dialog.open)dialog.close();document.body.classList.remove('dialog-open');state.focusBeforeDialog?.focus?.();state.focusBeforeDialog=null;}
  function openPlayer(video, opener) {
    const id=String(videoId(video)||'');const iframe=$('#youtubePlayer'), direct=$('#youtubeDirectLink');
    $('#playerTitle').textContent=titleOf(video)||'Untitled video';$('#playerChannel').textContent=val(video.channel_name,video.channel,'');
    direct.href=`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
    const safeId=/^[A-Za-z0-9_-]{11}$/.test(id);
    $('#playerUnavailable').hidden=safeId;
    iframe.hidden=!safeId;iframe.src=safeId?`https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`:'';
    openDialog($('#playerDialog'),opener);
    const close=()=>{iframe.src='about:blank';iframe.hidden=false;$('#playerUnavailable').hidden=true;};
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
    const changeLanguage=e=>{state.lang=e.target.value==='es'?'es':'en';try{localStorage.setItem('awa-language',state.lang);}catch{}applyLanguage();};
    $('#languageSelect').addEventListener('change',changeLanguage);$('#mobileLanguageSelect').addEventListener('change',changeLanguage);
    $('#menuToggle').addEventListener('click',()=>{const nav=$('#mobileNav');nav.hidden=!nav.hidden;$('#menuToggle').setAttribute('aria-expanded',String(!nav.hidden));$('#menuToggle').setAttribute('aria-label',t(nav.hidden?'openMenu':'closeMenu'));});
    $$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>{$('#mobileNav').hidden=true;$('#menuToggle').setAttribute('aria-expanded','false');}));
    const showBookmark=async opener=>{if(navigator.bookmark&&typeof navigator.bookmark.add==='function'){try{await navigator.bookmark.add({url:location.href,title:document.title});return;}catch{}}const platform=String(navigator.userAgentData?.platform||navigator.platform||navigator.userAgent||'');const mac=/mac|iphone|ipad|ipod/i.test(platform);$$('.shortcut').forEach(row=>row.classList.toggle('shortcut-recommended',mac?row.dataset.platform==='mac':row.dataset.platform==='other'));openDialog($('#bookmarkDialog'),opener);};
    ['#bookmarkOpen','#mobileBookmarkOpen','#footerBookmark'].forEach(sel=>$(sel)?.addEventListener('click',e=>showBookmark(e.currentTarget)));
    ['#bookmarkDialog','#noticeDialog'].forEach(sel=>{const dialog=$(sel);dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog(dialog);});$$(`[data-close-dialog="${dialog.id}"]`,dialog).forEach(el=>el.addEventListener('click',()=>closeDialog(dialog)));});
    const player=$('#playerDialog');player.addEventListener('cancel',e=>{e.preventDefault();closeDialog(player);});$$('[data-close-player]',player).forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeDialog(player);}));
    $$('[data-feedback]').forEach(button=>button.addEventListener('click',()=>openFeedbackForm(button.dataset.feedback,null,button)));
    $('#searchForm').addEventListener('submit',e=>e.preventDefault());
    $('#searchForm').addEventListener('input',()=>{state.shown=state.pageSize;render();});$('#searchForm').addEventListener('change',()=>{state.shown=state.pageSize;render();});
    $('#searchForm').addEventListener('reset',()=>setTimeout(()=>{state.shown=state.pageSize;render();},0));
    $('#sortSelect').addEventListener('change',()=>{state.shown=state.pageSize;render();});
    $('#loadMore').addEventListener('click',()=>{state.shown+=state.pageSize;render();});
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#searchInput').focus();}});
  }
  async function loadCatalogue() {
    try {const response=await fetch('catalogue/catalogue.json');if(!response.ok)throw new Error('HTTP '+response.status);const data=await response.json();if(!data||!Array.isArray(data.videos))throw new Error('Invalid public catalogue');
      const privatePreview=data.staging_preview===true&&["127.0.0.1","localhost","[::1]"].includes(location.hostname);document.getElementById("stagingBanner").hidden=!privatePreview;state.all=data.videos.filter(v=>v&&typeof v==='object'&&(privatePreview?['PUBLISHED','DRAFT'].includes(String(v.status||'').toUpperCase()):(!v.status||String(v.status).toUpperCase()==='PUBLISHED'))&&!v.private_admin_notes);
      $('#emptyState').hidden=true;
    } catch {state.all=[];state.catalogueFailed=true;}
    render();
  }
  $('#year').textContent=String(new Date().getFullYear());
  connectControls();applyLanguage();loadCatalogue();
})();
