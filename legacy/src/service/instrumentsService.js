import { loadJson } from './loadJson';

export default {
    getInstruments() {
        return loadJson('data/instruments.json');
    }
}
