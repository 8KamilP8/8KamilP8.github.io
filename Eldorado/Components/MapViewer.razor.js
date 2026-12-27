export function rect(element) {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { left, top, width, height };
}

export function startDrag(element, pointerId) {
    element.setPointerCapture(pointerId);
    return rect(element);
}
