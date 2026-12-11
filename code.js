figma.showUI(__html__, { themeColors: true });

const round = value => Number(value.toFixed(2));

const getDirection = ({ x, y }) => {
    const angle = Math.atan2(x, -y) * (180 / Math.PI);
    return angle < 0 ? angle + 360 : angle;
};

const getShadows = node => {
    const effects = node?.effects ?? [];
    return effects
        .filter(({ type, visible }) => type === "DROP_SHADOW" && visible)
        .map(({ color, offset, radius }) => ({
            color: [color.r, color.g, color.b, 1],
            opacity: round(color.a * 255),
            direction: round(getDirection(offset)),
            distance: round(Math.hypot(offset.x, offset.y)),
            softness: round(radius)
        }));
};

figma.ui.onmessage = ({ type }) => {
    if (type !== "get-drop-shadows") return;

    const shadows = getShadows(figma.currentPage.selection[0]);
    if (!shadows.length) {
        figma.notify("Select a layer with a Drop Shadow");
        return;
    }

    figma.ui.postMessage({ shadows });
};