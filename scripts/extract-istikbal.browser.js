/* Run manually in the browser console on https://istikbal.co.ma/.
 * Public catalogue only. No third-party requests, account access or uploads.
 */
(async () => {
  "use strict";
  if (location.origin !== "https://istikbal.co.ma") throw new Error("Ouvrez https://istikbal.co.ma/ avant de lancer cet outil.");
  if (window.istikbalExtractor?.running) throw new Error("Une extraction est déjà en cours.");
  const state = { running: true, stopped: false, products: new Map(), pages: [], errors: [], queue: [], seen: new Set(), complete: false, mode: null };
  const startedAt = new Date().toISOString();
  const delay = () => new Promise(resolve => setTimeout(resolve, 1500));
  const text = node => node?.textContent?.trim() || null;
  const absolute = value => { try { const u = new URL(value, location.origin); return u.protocol === "https:" ? u.href : null; } catch { return null; } };
  function publicURL(value) {
    const u = new URL(value, location.origin);
    if (u.origin !== location.origin) throw new Error("URL hors du site refusée");
    if (!/^\/(?:$|wp-json\/wc\/store\/v1\/products\/?$|produit\/|categorie-produit\/|boutique\/?|shop\/?|page\/\d+)/.test(u.pathname)) throw new Error("Page non catalogue refusée");
    u.hash = "";
    for (const key of [...u.searchParams.keys()]) if (!["page", "per_page"].includes(key)) u.searchParams.delete(key);
    return u.href;
  }
  async function request(url, json = false) {
    if (state.stopped) throw new Error("Arrêt demandé");
    const safe = publicURL(url);
    await delay();
    const response = await fetch(safe, { credentials: "omit", redirect: "error" });
    if (!response.ok) throw new Error(`HTTP ${response.status} : ${safe}`);
    const raw = await response.text();
    if (/request is being verified|just a moment|cf-chl-|challenge-platform|verify you are human/i.test(raw)) throw new Error("Protection anti-bot détectée — extraction arrêtée");
    if (json && !response.headers.get("content-type")?.includes("application/json")) return null;
    return json ? JSON.parse(raw) : new DOMParser().parseFromString(raw, "text/html");
  }
  function save() {
    const result = {
      schemaVersion: 1, source: location.origin, startedAt, exportedAt: new Date().toISOString(),
      mode: state.mode, complete: state.complete, stopped: state.stopped,
      notice: "Données publiques extraites. Les champs absents restent null. Une fin de parcours ne certifie pas la présence de toutes les variantes ni la fraîcheur des stocks.",
      products: [...state.products.values()], pages: state.pages, errors: state.errors,
      pendingURLs: state.queue.filter(url => !state.seen.has(url)),
    };
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `istikbal-catalogue-${Date.now()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    console.info(`Export : ${result.products.length} produits. Fichier téléchargé, aucune donnée envoyée.`);
    return result;
  }
  window.istikbalExtractor = {
    get running() { return state.running; },
    stop() { state.stopped = true; console.info("Arrêt demandé. Le fichier partiel sera téléchargé à la fin de la requête en cours."); },
    download: save,
    status() { return { running: state.running, products: state.products.size, visitedPages: state.seen.size, pendingPages: state.queue.length, errors: [...state.errors] }; },
  };
  if (!confirm("Extraire uniquement le catalogue public Istikbal ? Requêtes espacées de 1,5 seconde, sans cookies de compte. Le résultat est téléchargé sur votre appareil, jamais envoyé ailleurs. Gardez cet onglet ouvert.")) { state.running = false; return; }
  try {
    // Probe only the public WooCommerce Store API, never authenticated admin APIs.
    let api = null;
    try { api = await request("/wp-json/wc/store/v1/products?per_page=100&page=1", true); }
    catch (error) {
      if (!/HTTP 404|HTTP 400/.test(error.message)) throw error;
      state.errors.push({ phase: "API publique indisponible", message: error.message });
    }
    if (Array.isArray(api) && api.every(p => p.id && p.name && p.permalink)) {
      state.mode = "woocommerce-store-api";
      let page = 1;
      while (true) {
        for (const p of api) state.products.set(p.permalink, {
          sourceURL: p.permalink, extractedAt: new Date().toISOString(), id: p.id, slug: p.slug,
          name: p.name, prices: p.prices ?? null, descriptionHTML: p.description ?? null,
          shortDescriptionHTML: p.short_description ?? null, images: p.images ?? [],
          categories: p.categories ?? [], attributes: p.attributes ?? [], variations: p.variations ?? [],
          isInStock: p.is_in_stock ?? null, onSale: p.on_sale ?? null,
          // Preserve the complete public response without guessing variant prices or dimensions.
          rawPublicProduct: p,
        });
        state.pages.push({ url: `/wp-json/wc/store/v1/products?per_page=100&page=${page}`, count: api.length });
        console.info(`API : ${state.products.size} produits récupérés`);
        if (api.length < 100) break;
        api = await request(`/wp-json/wc/store/v1/products?per_page=100&page=${++page}`, true);
        if (!Array.isArray(api)) throw new Error("Réponse API inattendue — export partiel");
      }
    } else {
      state.mode = "public-html";
      state.queue.push(location.origin + "/");
      while (state.queue.length) {
        if (state.seen.size >= 5000) throw new Error("Limite de sécurité de 5000 pages atteinte");
        const url = state.queue.shift();
        if (state.seen.has(url)) continue;
        state.seen.add(url);
        const doc = await request(url);
        if (!doc.querySelector('a[href*="/produit/"], .product, .products')) throw new Error(`Contenu catalogue non reconnu : ${url}`);
        state.pages.push({ url, title: text(doc.querySelector("title")) });
        for (const a of doc.querySelectorAll('a[href]')) {
          try {
            const next = publicURL(a.getAttribute("href"));
            const path = new URL(next).pathname;
            if (/^\/(produit|categorie-produit)\//.test(path) || /^\/(shop|boutique)(\/|$)/.test(path) || a.closest(".woocommerce-pagination")) {
              if (!state.seen.has(next) && !state.queue.includes(next)) state.queue.push(next);
            }
          } catch { /* Non-catalogue and third-party links are intentionally ignored. */ }
        }
        if (!/^\/produit\//.test(new URL(url).pathname)) continue;
        const title = text(doc.querySelector("h1.product_title"));
        if (!title) throw new Error(`Fiche produit non reconnue : ${url}`);
        const structuredData = [];
        for (const node of doc.querySelectorAll('script[type="application/ld+json"]')) {
          try { structuredData.push(JSON.parse(node.textContent)); } catch { /* Keep other valid schema blocks. */ }
        }
        const gallery = [...doc.querySelectorAll(".woocommerce-product-gallery__image")].map(node => ({
          src: absolute(node.querySelector("a")?.getAttribute("href") || node.querySelector("img")?.getAttribute("data-src") || node.querySelector("img")?.getAttribute("src")),
          alt: node.querySelector("img")?.getAttribute("alt") || null,
        })).filter(i => i.src);
        const attributes = [...doc.querySelectorAll(".woocommerce-product-attributes tr")].map(row => ({ name: text(row.querySelector("th")), value: text(row.querySelector("td")) }));
        const variants = doc.querySelector("form.variations_form")?.getAttribute("data-product_variations");
        let variations = null;
        try { variations = variants ? JSON.parse(variants) : null; } catch { /* No invented variants. */ }
        state.products.set(url, {
          sourceURL: url, extractedAt: new Date().toISOString(), name: title,
          slug: new URL(url).pathname.split("/").filter(Boolean).pop(),
          priceText: text(doc.querySelector(".summary .price")),
          shortDescription: text(doc.querySelector(".woocommerce-product-details__short-description")),
          description: text(doc.querySelector("#tab-description")),
          stockText: text(doc.querySelector(".summary .stock")), sku: text(doc.querySelector(".sku")),
          categories: [...doc.querySelectorAll(".posted_in a")].map(a => text(a)),
          images: gallery, attributes, variations, structuredData,
        });
        console.info(`Pages : ${state.seen.size} · produits : ${state.products.size} · en attente : ${state.queue.length}`);
      }
    }
    state.complete = true;
  } catch (error) {
    state.errors.push({ at: new Date().toISOString(), message: String(error.message || error) });
    console.warn("Extraction interrompue sans contournement :", error.message);
  } finally {
    state.running = false;
    save();
    console.info("Vous pouvez renvoyer le fichier JSON dans Arena. Relancer le téléchargement : istikbalExtractor.download()");
  }
})();
