import{o as e,t}from"./config-BfI3Pxtq.js";var n=(e,t=document)=>t.querySelector(e),r=(e,t=document)=>[...t.querySelectorAll(e)],i=new Map(t.colors.map(e=>[e.name.toLowerCase(),e.hex])),a=t.productLines.flatMap(e=>e.references.map(t=>({...t,lineId:e.id,lineLabel:e.label}))),o=n(`#hero-garment-img`),s=n(`#hero-line-badge`),c=n(`#hero-garment-title`),l=n(`#hero-garment-tagline`),u=n(`#hero-garment-price`),d=n(`#hero-garment-specs`),f=n(`#hero-thumbs`),p=Math.max(0,a.findIndex(e=>e.id===`qatar-oversize`));function m(t){p=(t+a.length)%a.length;let n=a[p];s.className=`line-badge ${n.lineId}`,s.textContent=`${n.lineLabel} · ${n.catalogNum}`,o.src=n.image,o.alt=`${n.label} — ${n.lineLabel} DE CERO`,c.textContent=n.label,l.textContent=n.tagline||``,u.textContent=e(n.price),d.innerHTML=`
    <span class="spec-chip">${n.gsm}</span>
    <span class="spec-chip">${n.composition}</span>
    <span class="spec-chip">${n.sizesLabel}</span>
  `,r(`.thumb-btn`,f).forEach((e,t)=>{e.classList.toggle(`active`,t===p)})}a.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.className=`thumb-btn`,n.title=`${e.catalogNum} · ${e.label}`,n.setAttribute(`aria-label`,`Ver ${e.label}`),n.innerHTML=`<img src="${e.image}" alt="${e.label}" loading="lazy" />`,n.addEventListener(`click`,()=>m(t)),f.append(n)}),n(`#hero-prev`)?.addEventListener(`click`,()=>m(p-1)),n(`#hero-next`)?.addEventListener(`click`,()=>m(p+1)),m(p);function h(e){return!e.inventoryColors||e.inventoryColors.length===0?`<p class="color-note">${e.colorNote||`Consulta colores disponibles con tu asesor.`}</p>`:`
    <div class="swatch-row">${e.inventoryColors.map(e=>typeof e==`string`?`<span class="color-dot" style="background:${i.get(e.toLowerCase())||`#d6c29f`}" title="${e}" aria-label="${e}"></span>`:`<span class="color-dot ring" style="background:${e.hex};border-color:${e.ring}" title="${e.name}" aria-label="${e.name}"></span>`).join(``)}</div>
    ${e.colorNote?`<p class="color-note">${e.colorNote}</p>`:``}
  `}var g=n(`#catalog-grid`),_=`all`,v=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;function y(){g.innerHTML=``,(_===`all`?a:a.filter(e=>e.lineId===_)).forEach(t=>{let n=document.createElement(`article`);n.className=`prod-card`,n.innerHTML=`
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
          ${h(t)}
        </div>

        <div class="prod-foot">
          <div class="prod-price-wrap">
            <span class="prod-price">${e(t.price)}</span>
            <small>Prenda sin estampado</small>
          </div>
          <a class="prod-link" href="/personalizador.html">
            <span>Personalizar</span>
            ${v}
          </a>
        </div>
      </div>
    `,g.append(n)})}r(`#line-filters .filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{_=e.dataset.line,r(`#line-filters .filter-btn`).forEach(t=>t.classList.toggle(`active`,t===e)),y()})}),y();var b={pequeno:`Ideal para escudos, logos en pecho izquierdo o detalles en mangas.`,mediano:`Perfecto para gráficos centrales equilibrados en frente o espalda.`,grande:`Se adapta automáticamente en orientación horizontal o vertical según tu imagen.`,especial:`Sin límite de tamaño. Se calcula el valor exacto por cada cm² de tu diseño.`},x={pequeno:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`,mediano:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2.5"/></svg>`,grande:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 7h8"/><path d="M8 12h8"/><path d="M8 17h5"/></svg>`,especial:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 3 21"/><path d="M15 3h6v6"/><path d="M9 21H3v-6"/></svg>`},S=n(`#spaces-grid`);t.printSpaces.forEach(t=>{let n=document.createElement(`article`);n.className=`space-card`+(t.id===`grande`?` highlight`:``);let r=t.unlimited?`${e(t.pricePerCm2)} / cm²`:e(t.price);n.innerHTML=`
    <div class="space-top">
      <span class="space-size">${t.unlimited?`A medida`:t.desc}</span>
      <span class="space-icon" aria-hidden="true">${x[t.id]||``}</span>
    </div>
    <h3>${t.label}</h3>
    <div class="space-price">${r}</div>
    <p class="space-note">${b[t.id]||``}</p>
  `,S.append(n)});var C=n(`#year`);C&&(C.textContent=String(new Date().getFullYear()));