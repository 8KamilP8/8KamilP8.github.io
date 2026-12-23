// What Building.razor needs from the browser that CSS cannot do by itself.

const margin = 8;

/**
 * Places the building's description before it opens: below the tile, or above it when there is more room there,
 * and moved sideways so it stays inside the window. Runs in the browser's own listeners, so the description
 * opens already in place. Phones use the panel along the bottom of the screen instead (see Building.razor.css).
 */
export function attach(tile) {
    const place = () => {
        const tip = tile.querySelector('.building-rules');
        if (!tip || window.matchMedia('(max-width: 600px)').matches) {
            return;
        }

        // Measure while shown, even if it is still closed.
        const display = tip.style.display;
        tip.style.display = 'block';
        tip.style.removeProperty('--max-height');
        const width = tip.offsetWidth;
        const height = tip.offsetHeight;
        tip.style.display = display;

        const box = tile.getBoundingClientRect();
        const below = window.innerHeight - box.bottom - margin;
        const above = box.top - margin;
        const placeAbove = height > below && above > below;
        tile.dataset.placement = placeAbove ? 'above' : 'below';
        tip.style.setProperty('--max-height', `${Math.max(placeAbove ? above : below, 160)}px`);

        const centered = box.left + box.width / 2 - width / 2;
        const maxLeft = document.documentElement.clientWidth - margin - width;
        const left = Math.max(margin, Math.min(centered, maxLeft));
        tip.style.setProperty('--shift-x', `${left - centered}px`);
    };

    tile.addEventListener('mouseenter', place);
    tile.addEventListener('focusin', place);
    // Runs before Blazor's handler, which listens further up the page. A click inside the open description
    // must not move it.
    tile.addEventListener('click', event => {
        if (!event.target.closest('.building-rules')) {
            place();
        }
    });
}
