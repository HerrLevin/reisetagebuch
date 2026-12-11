<script setup lang="ts">
import InputLabel from '@shared/Components/InputLabel.vue';
import SelectInput from '@/Components/SelectInput.vue';
import { isNative } from '@/Services/ServerConfig';
import { useLocationHistoryStore } from '@/stores/locationHistory';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { AuthenticatedUserDto } from '../../../../types/Api.gen';

const { t } = useI18n();

defineProps<{
    user: AuthenticatedUserDto;
}>();

const { allowHistory: trackLocation, backgroundMode } = storeToRefs(
    useLocationHistoryStore(),
);
</script>

<template>
    <section>
        <header>
            <h2 class="text-lg font-medium">
                {{ t('settings.device_settings.title') }}
            </h2>

            <p class="mt-1 text-sm opacity-65">
                {{ t('settings.device_settings.description') }}
            </p>
        </header>

        <form class="mt-6 space-y-6">
            <div>
                <label>
                    <input
                        v-model="trackLocation"
                        name="trackHistory"
                        type="checkbox"
                        class="toggle"
                    />
                    {{ t('settings.device_settings.track_location_history') }}
                </label>
            </div>
            <div v-if="isNative()">
                <InputLabel
                    for="backgroundMode"
                    :value="t('settings.device_settings.background_mode')"
                />
                <SelectInput
                    id="backgroundMode"
                    v-model="backgroundMode"
                    :disabled="!trackLocation"
                    class="mt-1 block w-full"
                    :options="[
                        {
                            value: null,
                            label: t('settings.device_settings.background_off'),
                        },
                        {
                            value: 'significant',
                            label: t(
                                'settings.device_settings.background_significant',
                            ),
                        },
                        {
                            value: 'balanced',
                            label: t(
                                'settings.device_settings.background_balanced',
                            ),
                        },
                        {
                            value: 'precise',
                            label: t(
                                'settings.device_settings.background_precise',
                            ),
                        },
                    ]"
                ></SelectInput>
                <p class="mt-1 text-sm opacity-65">
                    {{ t('settings.device_settings.background_hint') }}
                </p>
            </div>
        </form>
    </section>
</template>
