import{o as e,t}from"./config-BfI3Pxtq.js";var n=(e,t=document)=>t.querySelector(e),r=(e,t=document)=>[...t.querySelectorAll(e)],i=new Map(t.colors.map(e=>[e.name.toLowerCase(),e.hex])),a=t.productLines.flatMap(e=>e.references.map(t=>({...t,lineId:e.id,lineLabel:e.label}))),o=n(`#hero-garment-img`),s=n(`#hero-line-badge`),c=n(`#hero-garment-title`),l=n(`#hero-garment-tagline`),u=n(`#hero-garment-price`),d=n(`#hero-garment-specs`),f=n(`#hero-thumbs`),p=n(`#hero-try-3d`),m=Math.max(0,a.findIndex(e=>e.id===`qatar-oversize`));function h(t){m=(t+a.length)%a.length;let n=a[m];if(s.className=`line-badge ${n.lineId}`,s.textContent=`${n.lineLabel} · ${n.catalogNum}`,o.src=n.image,o.alt=`${n.label} — ${n.lineLabel} DE CERO`,c.textContent=n.label,l.textContent=n.tagline||``,u.textContent=e(n.price),p){let e=n.audiences[0]||`Hombre`;p.dataset.line=n.lineId,p.dataset.ref=n.id,p.dataset.audience=e,p.href=`/personalizador.html?line=${encodeURIComponent(n.lineId)}&ref=${encodeURIComponent(n.id)}&audience=${encodeURIComponent(e)}`}d.innerHTML=`
    <span class="spec-chip">${n.gsm}</span>
    <span class="spec-chip">${n.composition}</span>
    <span class="spec-chip">${n.sizesLabel}</span>
  `,r(`.thumb-btn`,f).forEach((e,t)=>{e.classList.toggle(`active`,t===m)})}a.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.className=`thumb-btn`,n.title=`${e.catalogNum} · ${e.label}`,n.setAttribute(`aria-label`,`Ver ${e.label}`),n.innerHTML=`<img src="${e.image}" alt="${e.label}" loading="lazy" />`,n.addEventListener(`click`,()=>h(t)),f.append(n)}),n(`#hero-prev`)?.addEventListener(`click`,()=>h(m-1)),n(`#hero-next`)?.addEventListener(`click`,()=>h(m+1)),h(m);function g(e){return!e.inventoryColors||e.inventoryColors.length===0?`<p class="color-note">${e.colorNote||`Consulta colores disponibles con tu asesor.`}</p>`:`
    <div class="swatch-row">${e.inventoryColors.map(e=>typeof e==`string`?`<span class="color-dot" style="background:${i.get(e.toLowerCase())||`#d6c29f`}" title="${e}" aria-label="${e}"></span>`:`<span class="color-dot ring" style="background:${e.hex};border-color:${e.ring}" title="${e.name}" aria-label="${e.name}"></span>`).join(``)}</div>
    ${e.colorNote?`<p class="color-note">${e.colorNote}</p>`:``}
  `}var _=n(`#catalog-grid`),v=`all`,y=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;function b(){_.innerHTML=``,(v===`all`?a:a.filter(e=>e.lineId===v)).forEach(t=>{let n=document.createElement(`article`);n.className=`prod-card`,n.innerHTML=`
      <div class="prod-media">
        <img src="${t.image}" alt="${t.label} — ${t.lineLabel} DE CERO" loading="lazy" width="512" height="307" />
        <span class="line-badge ${t.lineId}">${t.lineLabel} · ${t.catalogNum}</span>
      </div>
      <div class="prod-body">
        <div>
          <div class="prod-title-row">
            <h3>${t.label}</h3>
          </div>
          ${t.tagline?`<p class="prod-tagline">${t.tagline}</p>`:``}
        </div>

        <div class="prod-specs">
          <div>
            <span class="prod-spec-label">Composición</span>
            <span class="prod-spec-val">${t.composition}</span>
          </div>
          <div>
            <span class="prod-spec-label">Gramaje</span>
            <span class="prod-spec-val">${t.gsm}</span>
          </div>
          <div class="prod-spec-full">
            <span class="prod-spec-label">Tallas / Modelo</span>
            <span class="prod-spec-val">${t.sizesLabel}</span>
          </div>
        </div>

        <div class="prod-colors">
          <span class="prod-spec-label">Colores del inventario</span>
          ${g(t)}
        </div>

        <div class="prod-foot">
          <div class="prod-price-wrap">
            <span class="prod-price">${e(t.price)}</span>
            <small>Prenda sin estampado</small>
          </div>
          <a
            class="prod-link"
            href="/personalizador.html?line=${encodeURIComponent(t.lineId)}&ref=${encodeURIComponent(t.id)}&audience=${encodeURIComponent(t.audiences[0]||`Hombre`)}"
            data-open-studio
            data-line="${t.lineId}"
            data-ref="${t.id}"
            data-audience="${t.audiences[0]||`Hombre`}"
          >
            <span>Personalizar</span>
            ${y}
          </a>
        </div>
      </div>
    `,_.append(n)})}r(`#line-filters .filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{v=e.dataset.line,r(`#line-filters .filter-btn`).forEach(t=>t.classList.toggle(`active`,t===e)),b()})}),b();var x={pequeno:`Ideal para escudos, logos en pecho izquierdo o detalles en mangas.`,mediano:`Perfecto para gráficos centrales equilibrados en frente o espalda.`,grande:`Se adapta automáticamente en orientación horizontal o vertical según tu imagen.`,especial:`Sin límite de tamaño. Se calcula el valor exacto por cada cm² de tu diseño.`},S={pequeno:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`,mediano:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2.5"/></svg>`,grande:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 7h8"/><path d="M8 12h8"/><path d="M8 17h5"/></svg>`,especial:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 3 21"/><path d="M15 3h6v6"/><path d="M9 21H3v-6"/></svg>`},C=n(`#spaces-grid`);t.printSpaces.forEach(t=>{let n=document.createElement(`article`);n.className=`space-card`+(t.id===`grande`?` highlight`:``);let r=t.unlimited?`${e(t.pricePerCm2)} / cm²`:e(t.price);n.innerHTML=`
    <div class="space-top">
      <span class="space-size">${t.unlimited?`A medida`:t.desc}</span>
      <span class="space-icon" aria-hidden="true">${S[t.id]||``}</span>
    </div>
    <h3>${t.label}</h3>
    <div class="space-price">${r}</div>
    <p class="space-note">${x[t.id]||``}</p>
  `,C.append(n)});var w=n(`#year`);w&&(w.textContent=String(new Date().getFullYear()));var T=n(`#personalizador-view`),E=n(`#studio-frame`),D=n(`#nav-studio-btn`),O=n(`#nav-back-btn`),k=n(`#nav-cart-btn`),A=n(`#nav-cart-count`),j=!1;function M({line:e=``,ref:t=``,audience:n=``}={},r=!0){document.body.classList.add(`studio-open`),T.hidden=!1,D.hidden=!0,O.hidden=!1,k.hidden=!1;let i=new URLSearchParams({embed:`1`});e&&i.set(`line`,e),t&&i.set(`ref`,t),n&&i.set(`audience`,n),j?(e||t||n)&&E.contentWindow?.postMessage({type:`decero-select-product`,line:e,ref:t,audience:n},`*`):(E.src=`/personalizador.html?${i.toString()}`,j=!0),r&&window.location.hash!==`#personalizador`&&history.pushState({studio:!0},``,`#personalizador`)}function N(e=null){if(document.body.classList.remove(`studio-open`),T.hidden=!0,D.hidden=!1,O.hidden=!0,k.hidden=!0,e){let t=document.querySelector(e);t&&t.scrollIntoView({behavior:`smooth`})}}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-open-studio]`);t&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),M({line:t.dataset.line||``,ref:t.dataset.ref||``,audience:t.dataset.audience||``})))}),O?.addEventListener(`click`,()=>{N(`#catalogo`),window.location.hash===`#personalizador`&&history.replaceState(null,``,`#catalogo`)}),r(`.nav-wrap a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,t=>{if(!document.body.classList.contains(`studio-open`))return;t.preventDefault();let n=e.getAttribute(`href`);N(n),history.replaceState(null,``,n)})}),k?.addEventListener(`click`,()=>{E.contentWindow?.postMessage({type:`decero-open-cart`},`*`)}),window.addEventListener(`message`,e=>{let t=e.data;t&&t.type===`decero-cart-count`&&A&&(A.textContent=String(t.count??0))}),window.addEventListener(`popstate`,()=>{window.location.hash===`#personalizador`?M({},!1):document.body.classList.contains(`studio-open`)&&N(window.location.hash||`#inicio`)}),window.location.hash===`#personalizador`&&M({},!1);