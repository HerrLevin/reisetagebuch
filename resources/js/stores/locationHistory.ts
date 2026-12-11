import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useLocationHistoryStore = defineStore(
    'locationHistory',
    () => {
        const allowHistory = ref<boolean | null>(null);
        // Native only: keep recording while the app is closed. null = off,
        // otherwise 'significant' | 'balanced' | 'precise' (see native plugins).
        const backgroundMode = ref<string | null>(null);

        function setAllowHistory(value: boolean) {
            allowHistory.value = value;
        }

        return {
            allowHistory,
            backgroundMode,
            setAllowHistory,
        };
    },
    {
        persist: true,
    },
);
