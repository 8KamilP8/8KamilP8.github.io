// What HelpTip.razor needs from the browser that CSS cannot do by itself.

const margin = 8;

/**
 * Places the description before it opens: below the content, or above it when there is more room there,
 * and moved sideways so it stays inside the window. Runs in the browser's own listeners, so the description
 * opens already in place. Phones use the panel along the bottom of the screen instead (see HelpTip.razor.css).
 */
export function attach(target) {
    const place = () => {
        const tip = target.querySelector('.help-panel');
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

        const box = target.getBoundingClientRect();
        const below = window.innerHeight - box.bottom - margin;
        const above = box.top - margin;
        const placeAbove = height > below && above > below;
        target.dataset.placement = placeAbove ? 'above' : 'below';
        tip.style.setProperty('--max-height', `${Math.max(placeAbove ? above : below, 160)}px`);

        const centered = box.left + box.width / 2 - width / 2;
        const maxLeft = document.documentElement.clientWidth - margin - width;
        const left = Math.max(margin, Math.min(centered, maxLeft));
        tip.style.setProperty('--shift-x', `${left - centered}px`);
    };

    target.addEventListener('mouseenter', place);
    target.addEventListener('focusin', place);
    // Runs before Blazor's handler, which listens further up the page. A click inside the open description
    // must not move it.
    target.addEventListener('click', event => {
        if (!event.target.closest('.help-panel')) {
            place();
        }
    });
}
