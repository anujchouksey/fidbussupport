(function () {
    // Configuration
    const WIDGET_URL = 'http://localhost:5173/?page=Embed'; // In production, this would be your actual domain

    // Create Iframe Container
    const container = document.createElement('div');
    container.id = 'fidbus-widget-container';
    container.style.position = 'fixed';
    container.style.bottom = '20px';
    container.style.right = '20px';
    container.style.width = '400px';
    container.style.height = '600px';
    container.style.zIndex = '999999';
    container.style.border = 'none';
    container.style.pointerEvents = 'none'; // Allow clicks to pass through transparent areas

    // Create Iframe
    const iframe = document.createElement('iframe');
    iframe.src = WIDGET_URL;
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.backgroundColor = 'transparent';
    iframe.allowTransparency = 'true';

    // Allow pointer events on the iframe content itself
    iframe.style.pointerEvents = 'auto';

    // Inject
    container.appendChild(iframe);
    document.body.appendChild(container);

    console.log('FidBus Widget Loaded');
})();
