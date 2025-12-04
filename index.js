export default {
    info: {
        id: 'console-filter',
        name: 'Console Filter',
        description: 'Suppresses noisy console.info messages',
    },
    init: () => {
        const info = globalThis.console.info;
        globalThis.console.info = function(...args) {
            if (args[0] === 'Available OpenRouter models:') {
                return;
            }
            return info.apply(this, args);
        }
    },
    exit: () => {},
}
