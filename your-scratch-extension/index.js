const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const TargetType = require('../../extension-support/target-type');

class Scratch3YourExtension {

    constructor (runtime) {
        // Initialization logic if needed
    }

    getInfo () {
        return {
            id: 'yourScratchExtension',
            name: 'Fetch',
            color1: '#0000ff',
            color2: '#ff00ff',
            blockIconURI: '../your-extension-icon.png',
            menuIconURI: '../your-extension-icon.png',
            blocks: [
                {
                    opcode: 'doFetch',
                    blockType: BlockType.REPORTER,
                    text: 'fetch [MY_STRING]',
                    terminal: false,
                    filter: [TargetType.SPRITE, TargetType.STAGE],
                    arguments: {
                        MY_STRING: {
                            type: ArgumentType.STRING,
                            defaultValue: 'https://example.com'
                        }
                    }
                }
            ]
        };
    }

    // Function name must match opcode
    doFetch({ MY_STRING }) {
        return fetch("https://corsproxy.io?url=" + MY_STRING)
            .then(response => response.json())
            .then(data => {
                // Convert object to string so Scratch can display it
                return typeof data === 'object' ? JSON.stringify(data) : String(data);
                console.log(data);
            })
            .catch(error => `Error: ${error.message}`);
    }
}

module.exports = Scratch3YourExtension;
