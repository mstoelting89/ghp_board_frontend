import { defineStore } from 'pinia';
import instrumentsService from '@/service/instrumentsService';

export const useInstrumentsStore = defineStore('instruments', {
    state: () => ({
        instruments: [],
    }),
    actions: {
        async loadInstruments() {
            this.instruments = await instrumentsService.getInstruments();
        },
    },
});
