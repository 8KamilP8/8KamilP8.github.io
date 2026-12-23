// What MapViewer.razor needs from the browser that Blazor cannot do by itself.

/** The element's position and size on screen, in CSS pixels. */
export function rect(element) {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { left, top, width, height };
}

/** Keeps the pointer's events on the element until it is released, so a drag goes on outside it. */
export function startDrag(element, pointerId) {
    element.setPointerCapture(pointerId);
    return rect(element);
}
