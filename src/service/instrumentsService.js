import { loadJson, withBase } from './loadJson';

export default {
    async getInstruments() {
        const instruments = await loadJson('data/instruments.json');
        return instruments.map((instrument) => ({ ...instrument, instrumentImage: withBase(instrument.instrumentImage) }));
    }
}
