(() => {
  const sectionIds = ['cart-drawer', 'header'];
  const announce = (message) => {
    const region = document.querySelector('[data-cart-live-region]');
    if (region) region.textContent = message;
  };
  const setDrawer = (open) => {
    document.body.classList.toggle('cart-drawer-open', open);
    const drawer = document.querySelector('[data-cart-drawer]');
    if (drawer) drawer.setAttribute('aria-hidden', String(!open));
  };
  const refreshCart = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('sections', sectionIds.join(','));
    const response = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Cart refresh failed');
    const sections = await response.json();
    sectionIds.forEach((id) => {
      const current = document.getElementById(`shopify-section-${id}`);
      if (current && sections[id]) current.innerHTML = sections[id];
    });
  };
  const addToCart = async (form) => {
    const response = await fetch('/cart/add.js', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    if (!response.ok) throw new Error('Item could not be added');
    await refreshCart();
    setDrawer(true);
    announce('Item added to cart.');
  };
  const changeLine = async (line, quantity) => {
    const response = await fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ line: Number(line), quantity: Number(quantity) })
    });
    if (!response.ok) throw new Error('Cart update failed');
    await refreshCart();
    announce('Cart updated.');
  };
  const loadProductRecommendations = async () => {
    const sections = document.querySelectorAll('[data-product-recommendations]');
    for (const section of sections) {
      if (!section.dataset.url || section.dataset.loaded === 'true') continue;
      try {
        const response = await fetch(section.dataset.url);
        if (!response.ok) continue;
        const html = document.createElement('div');
        html.innerHTML = await response.text();
        const replacement = html.querySelector('[data-product-recommendations]');
        if (replacement?.innerHTML.trim()) {
          section.innerHTML = replacement.innerHTML;
          section.dataset.loaded = 'true';
        }
      } catch (error) {
        /* Recommendations are optional; product purchase remains available. */
      }
    }
  };
  loadProductRecommendations();
  document.addEventListener('submit', async (event) => {
    const form = event.target.closest('[data-product-form]');
    if (!form) return;
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    try { await addToCart(form); } catch (error) { announce('Item could not be added. Please try again.'); }
    if (submit) submit.disabled = false;
  });
  document.addEventListener('click', async (event) => {
    const open = event.target.closest('[data-cart-open]');
    if (open) { event.preventDefault(); setDrawer(true); return; }
    const close = event.target.closest('[data-cart-close]');
    if (close) { event.preventDefault(); setDrawer(false); return; }
    const thumbnail = event.target.closest('[data-product-gallery-thumb]');
    if (thumbnail) {
      const gallery = thumbnail.closest('[data-product-gallery]');
      if (!gallery) return;
      const mediaId = String(thumbnail.dataset.productGalleryThumb);
      gallery.querySelectorAll('[data-product-media]').forEach((media) => media.classList.toggle('is-current', String(media.dataset.productMedia) === mediaId));
      gallery.querySelectorAll('[data-product-gallery-thumb]').forEach((item) => {
        const selected = String(item.dataset.productGalleryThumb) === mediaId;
        item.classList.toggle('is-current', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      return;
    }
    const quantityChange = event.target.closest('[data-product-quantity-change]');
    if (quantityChange) {
      const form = quantityChange.closest('[data-product-form]');
      const input = form?.querySelector('input[name="quantity"]');
      if (!input) return;
      const next = Math.max(1, Number(input.value || 1) + Number(quantityChange.dataset.productQuantityChange));
      input.value = String(next);
      return;
    }
    const change = event.target.closest('[data-cart-change]');
    if (!change) return;
    event.preventDefault();
    try { await changeLine(change.dataset.cartChange, change.dataset.cartQuantity); } catch (error) { announce('Cart could not be updated. Please try again.'); }
  });
  document.addEventListener('change', async (event) => {
    const input = event.target.closest('[data-cart-quantity]');
    if (input) {
      try { await changeLine(input.dataset.cartQuantity, input.value); } catch (error) { announce('Cart could not be updated. Please try again.'); }
      return;
    }
    const variantSelect = event.target.closest('[data-variant-select]');
    if (!variantSelect) return;
    const root = variantSelect.closest('[data-product-root]');
    const source = root?.querySelector('[data-product-json]');
    if (!root || !source) return;
    const variants = JSON.parse(source.textContent || '[]');
    const variant = variants.find((item) => String(item.id) === variantSelect.value);
    if (!variant) return;
    const formatter = new Intl.NumberFormat(document.documentElement.lang || 'en-US', { style: 'currency', currency: window.Shopify?.currency?.active || 'USD' });
    const price = root.querySelector('[data-product-price]');
    const compare = root.querySelector('[data-product-compare]');
    const sku = root.querySelector('[data-product-sku]');
    const submit = root.querySelector('[data-product-submit]');
    const availability = root.querySelector('[data-product-availability]');
    if (price) price.textContent = formatter.format(variant.price / 100);
    if (compare) {
      compare.textContent = variant.compare_at_price > variant.price ? formatter.format(variant.compare_at_price / 100) : '';
      compare.hidden = !(variant.compare_at_price > variant.price);
    }
    if (sku) sku.textContent = variant.sku ? `SKU: ${variant.sku}` : '';
    if (availability) {
      availability.textContent = variant.available ? 'Available to add to cart' : 'Unavailable';
      availability.classList.toggle('is-unavailable', !variant.available);
    }
    if (submit) { submit.disabled = !variant.available; submit.querySelector('span').textContent = variant.available ? 'Add to cart' : 'Unavailable'; }
    const featuredMediaId = variant.featured_media?.id || root.querySelector('[data-product-media].is-current')?.dataset.productMedia || root.querySelector('[data-product-media]')?.dataset.productMedia;
    if (featuredMediaId) {
      root.querySelectorAll('[data-product-media]').forEach((media) => media.classList.toggle('is-current', String(media.dataset.productMedia) === String(featuredMediaId)));
      root.querySelectorAll('[data-product-gallery-thumb]').forEach((thumbnail) => {
        const selected = String(thumbnail.dataset.productGalleryThumb) === String(featuredMediaId);
        thumbnail.classList.toggle('is-current', selected);
        thumbnail.setAttribute('aria-pressed', String(selected));
      });
    }
  });
})();
