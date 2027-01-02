(function () {
  const frame = document.getElementById("sb-preview-frame");
  const panelContainer = document.getElementById("sb-panel-container");
  const pageSwitcher = document.getElementById("page-switcher");
  let inlineEditEnabled = true;
  let selectedElement = null;

  function el(tag, props, kids) {
    const n = document.createElement(tag);
    if (props) {
      Object.entries(props).forEach(([k, v]) => {
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else if (k === "style") n.style.cssText = v;
        else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v);
      });
    }
    (kids || []).forEach(c => { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  const TEMPLATES = {
    islamic: {
      name: "منصة قرآنية / وقفية",
      pages: {
        home: [{ tag: "header", style: "background:#0D2238;color:#F8E7A8;padding:32px;text-align:center;border-bottom:3px solid #D4AF37;", title: "محراب النور", sub: "منصة قرآنية متكاملة للتلاوة والتدبر" }, { tag: "section", cards: [{ icon: "📖", title: "المصحف الشريف", desc: "انقر مرتين لتعديل هذا النص مباشرة داخل البطاقة." }, { icon: "🕌", title: "أقسام المحراب", desc: "تخصيص كامل للأيقونات والنصوص والألوان." }, { icon: "✨", title: "رسائل القرآن", desc: "إدارة الصفحات الفرعية وسياسة الخصوصية بسهولة." }] }],
        privacy: [{ tag: "article", title: "سياسة الخصوصية", sub: "نلتزم بحماية خصوصية الزوار وبياناتهم. يمكنك النقر هنا وتعديل بنود سياسة الخصوصية بالكامل كصفحة مستقلة." }],
        about: [{ tag: "article", title: "من نحن", sub: "مشروع تقني يهدف إلى تقديم تجربة رقمية راقية وميسرة." }]
      }
    },
    corporate: {
      name: "شركة واستشارات أعمال",
      pages: {
        home: [{ tag: "header", style: "background:#0F172A;color:#FFF;padding:44px 24px;text-align:center;", title: "مجموعة الأفق للاستشارات", sub: "حلول استراتيجية مبتكرة لنمو الأعمال" }, { tag: "section", cards: [{ icon: "📊", title: "التخطيط الاستراتيجي", desc: "تحليل الأسواق وبناء خطط التوسع المستدام." }, { icon: "🚀", title: "التحول الرقمي", desc: "أتمتة العمليات وتطوير البنية التقنية." }] }],
        privacy: [{ tag: "article", title: "سياسة الخصوصية", sub: "توضح هذه الصفحة سياسة التعامل مع بيانات العملاء والشركاء." }],
        about: [{ tag: "article", title: "عن الشركة", sub: "خبرة تمتد لأكثر من ١٥ عاماً في تطوير المؤسسات." }]
      }
    },
    ecommerce: {
      name: "متجر إلكتروني عصري",
      pages: {
        home: [{ tag: "header", style: "background:#18181B;color:#FAFAFA;padding:36px 24px;text-align:center;", title: "متجر أصالة", sub: "تشكيلة مختارة بعناية وجودة عالية" }, { tag: "section", cards: [{ icon: "🛍️", title: "المنتج المميز الأول", desc: "وصف المنتج وسعره مع إمكانية استبدال الصورة." }, { icon: "🎁", title: "المنتج المميز الثاني", desc: "تغليف فاخر وشحن سريع لجميع المناطق." }] }],
        privacy: [{ tag: "article", title: "سياسة الخصوصية والاسترجاع", sub: "تفاصيل حماية بيانات الدفع وسياسة الاستبدال." }],
        about: [{ tag: "article", title: "قصتنا", sub: "علامة تجارية تجمع بين الأصالة والحداثة." }]
      }
    },
    medical: {
      name: "عيادة ومركز طبي",
      pages: {
        home: [{ tag: "header", style: "background:#064E3B;color:#ECFDF5;padding:40px 24px;text-align:center;", title: "عيادات الرعاية المتقدمة", sub: "نخبة من الأطباء الاستشاريين بأحدث التقنيات" }, { tag: "section", cards: [{ icon: "🩺", title: "العيادات التخصصية", desc: "رعاية صحية شاملة ومتابعة دقيقة لكل مريض." }, { icon: "🔬", title: "المختبر والتشخيص", desc: "نتائج فورية ودقيقة بأعلى معايير الجودة." }] }],
        privacy: [{ tag: "article", title: "سرية السجلات الطبية", sub: "نلتزم بأعلى معايير الخصوصية وحماية الملفات الصحية للمراجعين." }],
        about: [{ tag: "article", title: "طاقمنا الطبي", sub: "فريق طبي متكامل لخدمتكم على مدار الساعة." }]
      }
    }
  };

  const FONTS = [
    { name: "الأميري (Amiri - عربي)", val: "\x27Amiri\x27, serif" },
    { name: "عارف رقعة (Aref Ruqaa - عربي)", val: "\x27Aref Ruqaa\x27, serif" },
    { name: "القاهرة (Cairo - عربي)", val: "\x27Cairo\x27, sans-serif" },
    { name: "تجوال (Tajawal - عربي)", val: "\x27Tajawal\x27, sans-serif" },
    { name: "آي بي إم عربي (IBM Plex - عربي)", val: "\x27IBM Plex Sans Arabic\x27, sans-serif" },
    { name: "ريم كوفي (Reem Kufi - عربي)", val: "\x27Reem Kufi\x27, sans-serif" },
    { name: "Inter (أجنبي حديث)", val: "\x27Inter\x27, sans-serif" },
    { name: "Playfair Display (أجنبي كلاسيكي)", val: "\x27Playfair Display\x27, serif" },
    { name: "Poppins (أجنبي عصري)", val: "\x27Poppins\x27, sans-serif" }
  ];

  const PALETTES = [
    { name: "وقار المحراب (لازورد وذهب)", bg: "#F8F5EE", header: "#0D2238", accent: "#D4AF37", text: "#142433" },
    { name: "هدوء الطبيعة (زمرد وعاج)", bg: "#F3F8F5", header: "#0B3B2E", accent: "#C59B27", text: "#102A22" },
    { name: "فخامة الأعمال (كحلي وفضي)", bg: "#F8FAFC", header: "#0F172A", accent: "#2563EB", text: "#1E293B" },
    { name: "دفء المخطوطات (عنابي ورملي)", bg: "#FAF6F0", header: "#3D0E1E", accent: "#D9A05B", text: "#2A1215" }
  ];

  const IMAGE_LIBRARY = [
    { title: "قوس ومسجد", url: "https://unsplash.com" },
    { title: "زخارف هندسية", url: "https://unsplash.com" },
    { title: "مكتب حديث", url: "https://unsplash.com" },
    { title: "فريق عمل", url: "https://unsplash.com" },
    { title: "جبال وضباب", url: "https://unsplash.com" },
    { title: "غابة خضراء", url: "https://unsplash.com" }
  ];

  const ICON_LIBRARY = ["📖", "🕌", "✨", "🌙", "🧭", "🎓", "💼", "🚀", "🩺", "🛍️", "🌿", "⭐", "💎", "🛡️", "📞", "✉️"];

  const WORKSPACE_STORAGE_KEY = "sanad-studio-workspace:v1";
  let currentPages = JSON.parse(JSON.stringify(TEMPLATES.islamic.pages));
  let currentPageKey = "home";
  let renderedCache = {};

  function restoreWorkspace() {
    try {
      const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || saved.version !== 1 || !saved.pages || typeof saved.pages !== "object") return false;
      currentPages = saved.pages;
      renderedCache = saved.renderedCache && typeof saved.renderedCache === "object" ? saved.renderedCache : {};
      currentPageKey = typeof saved.currentPageKey === "string" && currentPages[saved.currentPageKey]
        ? saved.currentPageKey : Object.keys(currentPages)[0] || "home";
      Object.entries(currentPages).forEach(([key, blocks]) => {
        if (key === "home" || key === "privacy" || key === "about") return;
        const exists = Array.from(pageSwitcher.options).some(option => option.value === key);
        if (!exists) {
          const firstBlock = Array.isArray(blocks) ? blocks[0] : null;
          const label = firstBlock && firstBlock.title ? firstBlock.title : "صفحة إضافية";
          pageSwitcher.appendChild(el("option", { value: key, text: "صفحة: " + label }));
        }
      });
      pageSwitcher.value = currentPageKey;
      return true;
    } catch (error) {
      console.warn("تعذر استعادة مساحة العمل المحلية:", error);
      return false;
    }
  }

  function persistWorkspace() {
    try {
      localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify({
        version: 1,
        currentPageKey,
        pages: currentPages,
        renderedCache,
        savedAt: new Date().toISOString()
      }));
      const status = document.querySelector(".sb-top-center span:last-child");
      if (status) status.textContent = "حُفظت التغييرات محلياً";
      return true;
    } catch (error) {
      const status = document.querySelector(".sb-top-center span:last-child");
      if (status) status.textContent = "تعذّر الحفظ المحلي";
      console.warn("تعذر حفظ مساحة العمل المحلية:", error);
      return false;
    }
  }

  restoreWorkspace();

  function buildPageDom(doc, blocks) {
    doc.body.replaceChildren();
    blocks.forEach(b => {
      if (b.tag === "header") {
        const h = doc.createElement("header");
        h.style.cssText = b.style;
        const h1 = doc.createElement("h1"); h1.textContent = b.title;
        const p = doc.createElement("p"); p.textContent = b.sub;
        h.append(h1, p);
        doc.body.appendChild(h);
      } else if (b.tag === "section") {
        const sec = doc.createElement("section");
        sec.style.cssText = "padding:40px 20px;max-width:1100px;margin:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;";
        (b.cards || []).forEach(c => {
          const card = doc.createElement("div");
          card.className = "ed-card";
          card.style.cssText = "background:#F8F5EE;border:1px solid #D4AF37;border-radius:14px;padding:20px;text-align:center;";
          const ic = doc.createElement("span"); ic.className = "ed-icon"; ic.style.fontSize = "32px"; ic.textContent = c.icon;
          const h3 = doc.createElement("h3"); h3.textContent = c.title;
          const p = doc.createElement("p"); p.textContent = c.desc;
          card.append(ic, h3, p);
          sec.appendChild(card);
        });
        doc.body.appendChild(sec);
      } else if (b.tag === "article") {
        const art = doc.createElement("section");
        art.style.cssText = "padding:48px 24px;max-width:860px;margin:auto;line-height:1.9;";
        const h1 = doc.createElement("h1"); h1.textContent = b.title;
        const p = doc.createElement("p"); p.textContent = b.sub;
        art.append(h1, p);
        doc.body.appendChild(art);
      }
    });
    const ftr = doc.createElement("footer");
    ftr.style.cssText = "background:#0D2238;color:#E2E8F0;padding:22px;text-align:center;margin-top:32px;";
    ftr.textContent = "جميع الحقوق محفوظة © ٢٠٢٧";
    doc.body.appendChild(ftr);
  }

  function loadPage(key) {
    const doc = frame.contentDocument || frame.contentWindow.document;
    doc.open();
    doc.write("<!doctype html><html lang=\x27ar\x27 dir=\x27rtl\x27><head><meta charset=\x27utf-8\x27><link href=\x27https://googleapis.com rel=\x27stylesheet\x27><style>*{box-sizing:border-box}body{margin:0;font-family:\x27Tajawal\x27,sans-serif;transition:all .2s}.sb-selected{outline:2.5px dashed #D4AF37 !important;outline-offset:3px;}</style></head><body></body></html>");
    doc.close();
    if (renderedCache[key]) {
      doc.body.innerHTML = renderedCache[key];
    } else {
      buildPageDom(doc, currentPages[key] || currentPages.home);
      renderedCache[key] = doc.body.innerHTML;
    }
    bindFrameInteractions();
  }

  function saveCurrentCache() {
    const doc = frame.contentDocument || frame.contentWindow.document;
    if (doc && doc.body) {
      doc.querySelectorAll(".sb-selected").forEach(x => x.classList.remove("sb-selected"));
      renderedCache[currentPageKey] = doc.body.innerHTML;
      persistWorkspace();
    }
  }

  function bindFrameInteractions() {
    const doc = frame.contentDocument || frame.contentWindow.document;
    if (!doc || !doc.body) return;
    doc.body.querySelectorAll("h1, h2, h3, h4, p, span, a, button").forEach(x => {
      x.contentEditable = inlineEditEnabled ? "true" : "false";
    });
    doc.body.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      doc.querySelectorAll(".sb-selected").forEach(x => x.classList.remove("sb-selected"));
      selectedElement = e.target;
      selectedElement.classList.add("sb-selected");
      if (document.querySelector(".sb-tab.active")?.dataset.tab === "inspector") renderTab("inspector");
    };
    doc.body.oninput = () => { renderedCache[currentPageKey] = doc.body.innerHTML; persistWorkspace(); };
  }

  loadPage("home");

  pageSwitcher.onchange = () => {
    saveCurrentCache();
    currentPageKey = pageSwitcher.value;
    persistWorkspace();
    loadPage(currentPageKey);
  };

  document.getElementById("btn-add-page").onclick = () => {
    const name = prompt("أدخل اسم الصفحة الجديدة (مثال: الأسئلة الشائعة):");
    if (!name) return;
    saveCurrentCache();
    const key = "page_" + Date.now();
    currentPages[key] = [{ tag: "article", title: name, sub: "محتوى صفحة " + name + " — انقر هنا للتعديل المباشر." }];
    persistWorkspace();
    pageSwitcher.appendChild(el("option", { value: key, text: "صفحة: " + name }));
    pageSwitcher.value = key;
    currentPageKey = key;
    persistWorkspace();
    loadPage(key);
  };

  document.querySelectorAll("[data-vp]").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll("[data-vp]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      frame.classList.remove("tablet", "mobile");
      if (btn.dataset.vp === "tablet") frame.classList.add("tablet");
      if (btn.dataset.vp === "mobile") frame.classList.add("mobile");
    };
  });

  document.getElementById("btn-toggle-edit").onclick = e => {
    inlineEditEnabled = !inlineEditEnabled;
    e.currentTarget.textContent = inlineEditEnabled ? "✎ التعديل المباشر: مُفعّل" : "✎ التعديل المباشر: مُغلق";
    bindFrameInteractions();
  };

  document.getElementById("btn-export-html").onclick = () => {
    saveCurrentCache();
    const full = "<!doctype html><html lang=\x27ar\x27 dir=\x27rtl\x27><head><meta charset=\x27utf-8\x27><meta name=\x27viewport\x27 content=\x27width=device-width,initial-scale=1\x27><title>" + (pageSwitcher.options[pageSwitcher.selectedIndex]?.text || "موقعي") + "</title><style>body{margin:0;font-family:Tahoma,Arial,sans-serif;line-height:1.8}*{box-sizing:border-box}</style></head><body>" + (renderedCache[currentPageKey] || "") + "</body></html>";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([full], { type: "text/html;charset=utf-8" }));
    a.download = currentPageKey + "-exported.html";
    a.click();
  };

  function renderTab(tabName) {
    panelContainer.replaceChildren();
    if (tabName === "templates") {
      const urlInp = el("input", { type: "url", class: "sb-inp", placeholder: "https://example.com" });
      const urlBtn = el("button", { type: "button", class: "sb-btn primary", text: "جلب الموقع وفتحه للتعديل", onclick: async () => {
        const u = urlInp.value.trim(); if (!u) return;
        try {
          const res = await fetch("/proxy?url=" + encodeURIComponent(u));
          if (!res.ok) throw new Error();
          const html = await res.text();
          const doc = frame.contentDocument || frame.contentWindow.document;
          doc.open(); doc.write(html); doc.close();
          setTimeout(bindFrameInteractions, 300);
        } catch (_) {
          alert("ميزة جلب الروابط الخارجية تعمل تلقائياً فور رفع المشروع على Cloudflare Pages عبر دالة /functions/proxy.js");
        }
      }});
      panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "🌐 تعديل موقع جاهز عبر الرابط" }), el("label", { class: "sb-lbl" }, ["أدخل رابط الموقع", urlInp]), urlBtn]));

      const tplGrid = el("div", { class: "sb-grid2" }, Object.entries(TEMPLATES).map(([k, tpl]) =>
        el("button", { type: "button", class: "tpl-item", text: tpl.name, onclick: () => {
          currentPages = JSON.parse(JSON.stringify(tpl.pages));
          renderedCache = {};
          currentPageKey = "home";
          pageSwitcher.value = "home";
          loadPage("home");
        }})
      ));
      panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "🏛️ قوالب جاهزة لأشهر المجالات" }), tplGrid]));
    }

    if (tabName === "inspector") {
      if (!selectedElement) {
        panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "تحرير العنصر المحدد" }), el("p", { style: "font-size:12.5px;color:#94A3B8;margin:0;", text: "انقر على أي بطاقة أو نص أو أيقونة داخل المعاينة لتعديل خصائصها أو استبدال أيقونتها." })]));
        return;
      }
      const txtArea = el("textarea", { class: "sb-txt" }); txtArea.value = selectedElement.textContent;
      txtArea.oninput = () => { selectedElement.textContent = txtArea.value; saveCurrentCache(); };
      const colInp = el("input", { type: "color", class: "sb-inp", style: "height:36px;padding:2px;" });
      colInp.oninput = () => { selectedElement.style.color = colInp.value; saveCurrentCache(); };
      const bgInp = el("input", { type: "color", class: "sb-inp", style: "height:36px;padding:2px;" });
      bgInp.oninput = () => { selectedElement.style.backgroundColor = bgInp.value; saveCurrentCache(); };
      const fsInp = el("input", { type: "number", class: "sb-inp", value: "18" });
      fsInp.oninput = () => { selectedElement.style.fontSize = fsInp.value + "px"; saveCurrentCache(); };
      const radInp = el("input", { type: "number", class: "sb-inp", value: "12" });
      radInp.oninput = () => { selectedElement.style.borderRadius = radInp.value + "px"; saveCurrentCache(); };
      const icGrid = el("div", { style: "display:flex;flex-wrap:wrap;gap:5px;" }, ICON_LIBRARY.map(ic =>
        el("button", { type: "button", class: "sb-btn", style: "padding:4px 8px;", text: ic, onclick: () => { selectedElement.textContent = ic; saveCurrentCache(); } })
      ));
      const dupBtn = el("button", { type: "button", class: "sb-btn", text: "نسخ هذا العنصر / البطاقة", onclick: () => {
        const cl = selectedElement.cloneNode(true); cl.classList.remove("sb-selected");
        selectedElement.parentNode.insertBefore(cl, selectedElement.nextSibling);
        bindFrameInteractions(); saveCurrentCache();
      }});
      panelContainer.appendChild(el("div", { class: "sb-card" }, [
        el("h4", { text: "تخصيص العنصر: " + selectedElement.tagName.toLowerCase() }),
        el("label", { class: "sb-lbl" }, ["النص / المحتوى", txtArea]),
        el("div", { class: "sb-grid2" }, [el("label", { class: "sb-lbl" }, ["لون النص", colInp]), el("label", { class: "sb-lbl" }, ["لون الخلفية", bgInp])]),
        el("div", { class: "sb-grid2" }, [el("label", { class: "sb-lbl" }, ["حجم الخط", fsInp]), el("label", { class: "sb-lbl" }, ["استدارة الزوايا", radInp])]),
        el("label", { class: "sb-lbl" }, ["استبدال الأيقونة / الرمز", icGrid]),
        dupBtn
      ]));
    }

    if (tabName === "media") {
      const grid = el("div", { class: "sb-grid2" }, IMAGE_LIBRARY.map(item => {
        const img = el("img", { src: item.url, alt: item.title });
        return el("button", { type: "button", class: "img-item", onclick: () => {
          const doc = frame.contentDocument || frame.contentWindow.document;
          const newImg = doc.createElement("img");
          newImg.src = item.url;
          newImg.style.cssText = "width:100%;max-height:260px;object-fit:cover;border-radius:12px;margin:12px 0;";
          (selectedElement || doc.body).appendChild(newImg);
          saveCurrentCache();
        }}, [img, el("span", { text: item.title })]);
      }));
      panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "🖼️ مكتبة الصور عالية الجودة" }), grid]));
    }

    if (tabName === "theme") {
      const fSel = el("select", { class: "sb-sel" }, FONTS.map(f => el("option", { value: f.val, text: f.name })));
      fSel.onchange = () => { const doc = frame.contentDocument || frame.contentWindow.document; doc.body.style.fontFamily = fSel.value; saveCurrentCache(); };
      panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "🔤 مكتبة الخطوط العربية والأجنبية" }), fSel]));

      const pGrid = el("div", { class: "sb-grid2" }, PALETTES.map(p => {
        const sw = el("div", { class: "pal-swatches" }, [
          el("span", { style: "background:" + p.header }),
          el("span", { style: "background:" + p.accent }),
          el("span", { style: "background:" + p.bg })
        ]);
        return el("button", { type: "button", class: "pal-item", onclick: () => {
          const doc = frame.contentDocument || frame.contentWindow.document;
          doc.body.style.backgroundColor = p.bg;
          doc.body.style.color = p.text;
          doc.querySelectorAll("header, footer").forEach(hf => { hf.style.backgroundColor = p.header; hf.style.borderColor = p.accent; });
          saveCurrentCache();
        }}, [sw, el("span", { text: p.name })]);
      }));
      panelContainer.appendChild(el("div", { class: "sb-card" }, [el("h4", { text: "🎨 لوحات ألوان متناغمة فلسفياً وبصرياً" }), pGrid]));
    }
  }

  document.querySelectorAll(".sb-tab").forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll(".sb-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderTab(tab.dataset.tab);
    };
  });

  renderTab("templates");
})();
