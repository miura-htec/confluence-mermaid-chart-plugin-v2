import {h} from 'https://esm.sh/preact';
import htm from 'https://esm.sh/htm';
import {useEffect} from 'https://esm.sh/preact/hooks';

const html = htm.bind(h);

const getImageMimeType = (imageFormat) => {
    return imageFormat === 'svg' ? 'image/svg+xml' : 'image/x-png';
};

export function Diagram({document, onOpenFrame, mcAccessToken}) {
    let image = '';
    if (document.documentID) {
        const imageSrc = `data:${getImageMimeType(document.imageFormat)};base64,${document.diagramImage}`;
        image = html`
            <div class="image">
                <img src="${imageSrc}" alt="${document.title}"/>
            </div>`;
    }

    const buildUrl = (pathname) => {
        return `${MC_BASE_URL}/oauth/frame/?token=${mcAccessToken}&redirect=${pathname}`;
    };


    const onSelect = () => {
        onOpenFrame(buildUrl(
            `/app/plugins/confluence/select?pluginSource=confluence`))
        return false;
    };

    useEffect(() => {
        if (!document.documentID) {
            onSelect();
        }
    }, [document])

    return html`
        <div id="diagram-container">
            <div class="diagram">
                ${image}
            </div>
           
        </div>
    `;
}
