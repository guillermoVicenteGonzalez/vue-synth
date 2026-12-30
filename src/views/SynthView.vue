<template>
	<component :is="currentLayout">
		<template #waves>
			<ModuleCardListWidget v-model="MainAudioCluster"></ModuleCardListWidget>
		</template>
		<template #filters>
			<EffectListWidget
				v-if="MainAudioCluster"
				v-model="filters"
				:context="mainContext"
				:sources="MainAudioCluster"
			></EffectListWidget>
		</template>

		<template #effects="{ variant }">
			<VsEffectsWidget
				v-model="MainAudioCluster.effects"
				class="effects"
				:variant="variant"
			></VsEffectsWidget>
		</template>

		<template #actions="{ variant }">
			<ActionsWidget
				v-model:transpose="transposeAmount"
				v-model:volume="MainAudioCluster.volume"
				:source="MainAudioCluster"
				orientation="horizontal"
				:variant="variant"
				@create-wave="createNewModule"
				@create-filter="createFilter"
				@delete-all="deleteAll"
			></ActionsWidget>
		</template>
		<template #envelope>
			<EnvelopeControlWidget v-model="envelope" />
		</template>
		<template #lfo="{ listVariant, widgetVariant, widgetOrientationVariant }">
			<LfoWidgetListWidget
				v-model="lfos"
				:widget-variant="widgetVariant"
				:variant="listVariant"
				:context="mainContext"
				:sources="lfoSources"
				:widget-orientation-variant="widgetOrientationVariant"
			></LfoWidgetListWidget>
		</template>
		<template #piano>
			<KeyboardWidget
				v-model="transposeAmount"
				:envelope="envelope"
				:context="mainContext"
				:source-cluster="MainAudioCluster"
			></KeyboardWidget>
		</template>

		<template #footer>
			<VSFooter></VSFooter>
		</template>
	</component>
</template>

<script setup lang="ts">
import { useMonitorSize } from "@/composables/useMonitorSize";
import usePresets from "@/composables/usePresets";
import useSynth from "@/composables/useSynth";
import MobileSynthLayout from "@/layouts/synth/MobileSynthLayout.vue";
import PortraitSynthLayout from "@/layouts/synth/PortraitSynthLayout.vue";
import SynthLayout from "@/layouts/synth/SynthLayout.vue";
import AudioCluster from "@/models/AudioCluster";
import AudioModule from "@/models/AudioModule";
import FilterHandler from "@/models/FilterHandler";
import { type LfoSource } from "@/models/LFOHandler";
import ActionsWidget from "@/widgets/ActionsWidget/ActionsWidget.vue";
import EffectListWidget from "@/widgets/EffectList/EffectListWidget.vue";
import type { EffectCardLayouts } from "@/widgets/Effects/EffectCard.vue";
import VsEffectsWidget from "@/widgets/Effects/VsEffectsWidget.vue";
import EnvelopeControlWidget from "@/widgets/EnvelopeControl/EnvelopeControlWidget.vue";
import VSFooter from "@/widgets/Footer/VSFooter.vue";
import KeyboardWidget from "@/widgets/Keyboard/KeyboardWidget.vue";
import LfoWidgetListWidget from "@/widgets/LfoWidgetList/LfoWidgetListWidget.vue";
import ModuleCardListWidget from "@/widgets/ModuleCardList/ModuleCardListWidget.vue";
import { computed, onMounted, provide, ref, watchEffect } from "vue";

const { uploadPreset, loadPreset } = usePresets();
const { browserHeight, browserWidth } = useMonitorSize();

const transposeAmount = ref<number>(0);

const currentLayout = computed(() => {
	if (browserWidth.value <= 600) return MobileSynthLayout;

	if (browserWidth.value <= 1380 && browserHeight.value > 600) {
		return MobileSynthLayout;
	}

	if (browserHeight.value < 600) {
		return PortraitSynthLayout;
	}

	return SynthLayout;
});

//TODO: Encapsular esto y el computed de arriba en un useLayout
watchEffect(() => {
	if (currentLayout.value == MobileSynthLayout)
		provide<EffectCardLayouts>("effectCardLayout", "horizontal");

	if (currentLayout.value == PortraitSynthLayout)
		provide<EffectCardLayouts>("effectCardLayout", "vertical");
	if (currentLayout.value == SynthLayout)
		provide<EffectCardLayouts>("effectCardLayout", "default");
});

const MAX_FILTERS = 5;

const { cluster: MainAudioCluster, envelope, lfos, filters } = useSynth();
const mainContext = computed(() => MainAudioCluster.value.context);

const lfoSources = computed<LfoSource[]>(() => {
	const modules: AudioModule[] = MainAudioCluster.value
		.modules as AudioModule[];
	const fils: AudioNode[] = filters.value.map(f => f.filter);
	const sources: LfoSource[] = [];
	return sources
		.concat(...fils, ...modules)
		.concat(MainAudioCluster.value as AudioCluster);
});

function createNewModule() {
	const waveName = `wave ${MainAudioCluster.value.modules.length}`;
	MainAudioCluster.value.createModule(waveName, "sine");
}

function createFilter() {
	if (filters.value.length >= MAX_FILTERS) return;
	const newFilter = new FilterHandler(MainAudioCluster.value.context);
	filters.value.push(newFilter);
	return newFilter;
}

function deleteAll() {
	MainAudioCluster.value.modules.forEach(module => {
		module.destroyModule();
	});
	filters.value.forEach(filter => {
		filter.detachModule();
	});
	filters.value = [];
	MainAudioCluster.value.modules = [];
}

onMounted(async () => {
	createNewModule();
	createFilter();

	//TODO: Delete. Just testing
	try {
		const response = await fetch(
			`${import.meta.env.BASE_URL}presets/default.json`
		);
		if (!response.ok) {
			throw new Error(`Failed to fetch startup preset: ${response.status}`);
		}

		const file = new File([await response.blob()], "default.json", {
			type: "application/json",
		});

		await uploadPreset(file);
		loadPreset("default");
	} catch (error) {
		console.error("Failed to load startup preset:", error);
	}
});
</script>

<style scoped lang="scss">
.components {
	height: 100%;
	width: 100%;
	display: grid;
	grid-template-columns: 4fr 3fr;
	grid-template-rows: minmax(80%, 10fr) minmax(10%, 1fr);
	gap: 0.5rem;

	&__controls {
		grid-column: 1/-1;
		background-color: transparent;
		position: relative;
		bottom: 0;
		height: fit-content;
		padding: 1rem;
		gap: 1rem;
	}

	@include respond(tab-port) {
		display: grid;
	}

	@include respond(phone) {
		// display:;
	}
}

.testContainer {
	background-color: red;
	height: 20px;
	width: 100px;
}
</style>
