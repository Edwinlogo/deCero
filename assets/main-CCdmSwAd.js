import{o as e,t}from"./config-DViVCSAD.js";var n=(e,t=document)=>t.querySelector(e),r=(e,t=document)=>[...t.querySelectorAll(e)],i=e=>{let t=parseInt((e||`#ffffff`).slice(1),16),n=t>>16&255,r=t>>8&255,i=t&255;return(.299*n+.587*r+.114*i)/255},a=n(`#hero-swatches`),o=n(`#shirt-body`),s=n(`#shirt-print`),c=n(`#preview-color-name`);function l(e){o.setAttribute(`fill`,e.hex),s.setAttribute(`fill`,i(e.hex)>.55?`#111827`:`#ffffff`),c.textContent=e.name,r(`.hero-swatch`,a).forEach(t=>t.classList.toggle(`active`,t.dataset.hex.toLowerCase()===e.hex.toLowerCase()))}t.colors.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`hero-swatch`,t.style.background=e.hex,t.dataset.hex=e.hex,t.title=e.name,t.setAttribute(`aria-label`,`Color ${e.name}`),t.addEventListener(`click`,()=>l(e)),a.append(t)}),l(t.colors.find(e=>e.name===`Negro`)||t.colors[0]);var u=n(`#catalog-grid`),d=`all`;function f(){u.innerHTML=``,(d===`all`?t.productLines:t.productLines.filter(e=>e.id===d)).forEach(t=>{t.references.forEach(n=>{let r=document.createElement(`article`);r.className=`prod-card`,r.innerHTML=`
        <div class="prod-top">
          <span class="line-badge ${t.id}">${t.label}</span>
          ${n.customCollar?`<span class="collar-tag">Cuello personalizable</span>`:``}
        </div>
        <h3>${n.label}</h3>
        <div class="prod-aud">
          ${n.audiences.map(e=>`<span>${e}</span>`).join(``)}
        </div>
        <div class="prod-foot">
          <span class="prod-price">${e(n.price)}</span>
          <a class="prod-link" href="/personalizador.html">Personalizar →</a>
        </div>
      `,u.append(r)})})}r(`#line-filters .filter-btn`).forEach(e=>{e.addEventListener(`click`,()=>{d=e.dataset.line,r(`#line-filters .filter-btn`).forEach(t=>t.classList.toggle(`active`,t===e)),f()})}),f();var p={pequeno:`Ideal para escudos, logos en pecho izquierdo o detalles en mangas.`,mediano:`Perfecto para gráficos centrales equilibrados en frente o espalda.`,grande:`Se adapta automáticamente en orientación horizontal o vertical según tu imagen.`,especial:`Sin límite de tamaño. Se calcula el valor exacto por cada cm² de tu diseño.`},m=n(`#spaces-grid`);t.printSpaces.forEach(t=>{let n=document.createElement(`article`);n.className=`space-card`+(t.id===`grande`?` highlight`:``);let r=t.unlimited?`${e(t.pricePerCm2)} / cm²`:e(t.price);n.innerHTML=`
    <span class="space-size">${t.unlimited?`Sin límite de tamaño`:t.desc}</span>
    <h3>${t.label}</h3>
    <div class="space-price">${r}</div>
    <p class="space-note">${p[t.id]||``}</p>
  `,m.append(n)});var h=n(`#year`);h&&(h.textContent=String(new Date().getFullYear()));