<template>
	<div class="mobile-layout">
		<div class="mobile-layout__header">
			<MobileLandHeader v-model="activeTab"></MobileLandHeader>
		</div>
		<div class="mobile-layout__body">
			<VsTab :active="activeTab == 'voices'" class="mobile-layout__voices">
				<slot name="waves"></slot>
			</VsTab>

			<VsTab :active="activeTab == 'filters '">
				<slot name="filters"></slot>
			</VsTab>

			<VsTab :active="activeTab == 'effects'">
				<slot name="effects" variant="minimal"></slot>
			</VsTab>
			<VsTab :active="activeTab == 'env-lfo'">
				<div class="mobile-layout__env-lfo">
					<slot name="envelope" variant="minimal"></slot>
					<slot
						name="lfo"
						list-variant="horizontal"
						widget-variant="default"
						widget-orientation-variant="vertical"
					></slot>
				</div>
			</VsTab>
		</div>

		<div class="mobile-layout__actions">
			<slot name="actions" variant="rounded"></slot>
		</div>

		<div class="mobile-layout__controls"></div>

		<div class="mobile-layout__piano">
			<slot name="piano"></slot>
		</div>
	</div>
</template>

<script setup lang="ts">
import VsTab from "@/components/common/VsTab/VsTab.vue";
import type { ActionsWidgetVariants } from "@/widgets/ActionsWidget/ActionsWidget.vue";
import type { EffectWrapperVariants } from "@/widgets/Effects/EffectWrapper.vue";
import type {
	LFOWidgetOrientation,
	LFOWidgetVariants,
} from "@/widgets/LfoWdidget/LfoWdidgetWidget.vue";
import type { LfoWidgetListVariants } from "@/widgets/LfoWidgetList/LfoWidgetListWidget.vue";
import MobileLandHeader, {
	type MobileLandHeaderTabs,
} from "@/widgets/MobileLandHeader/MobileLandHeader.vue";
import { ref } from "vue";

// const tabItems = ["envelope", "piano", "LFO"];
const activeTab = ref<MobileLandHeaderTabs>("voices");

defineSlots<{
	actions(props: { variant: ActionsWidgetVariants }): void;
	envelope(): void;
	waves(): void;
	filters(): void;
	lfo(props: {
		listVariant: LfoWidgetListVariants;
		widgetVariant: LFOWidgetVariants;
		widgetOrientationVariant: LFOWidgetOrientation;
	}): void;
	piano(): void;
	effects(props: { variant?: EffectWrapperVariants }): void;
	header(): void;
}>();
</script>

<style lang="scss" scoped>
$global-bg-color: $bg-color-1;

$header-color: black;
$header-text-color: white;

$base-components-h: 40%;
$min-components-h: 28rem;

$base-actions-h: 4rem;

$base-controls-h: 40%;

$base-enveloppe-h: 25%;

$base-analyser-h: 10%;

$min-header-h: 4rem;
$max-header-h: 12.2rem;

$min-body-h: 7rem;
$max-body-h: 100%;

$max-piano-h: 15rem;
$min-piano-h: 0;

.mobile-layout {
	background-color: $global-bg-color;
	color: $text-color;

	width: 100vw;
	height: 100dvh;

	max-width: 100vw;
	max-height: 100dvh;

	overflow: hidden;
	display: flex;
	flex-direction: column;
	// gap: $gap-sm;

	&__header {
		flex: 0 0 $max-header-h;
		height: $max-header-h;
	}

	&__body {
		flex: 1 1 $max-body-h;
		max-height: 100%;
		overflow: auto;
	}

	&__actions {
		// height: 100%;
		padding: $gap-df;
	}

	&__env-lfo {
		max-width: 100%;
		height: 100%;
		max-height: 100%;

		display: flex;
		flex-direction: column;
		padding: $gap-df;
		gap: $gap-df;
	}

	&__piano {
		height: fit-content;

		min-height: $min-piano-h;

		background-color: green;
		flex: 1 0 $max-piano-h;
	}

	&__voices {
		// max-height: 100%;

		gap: $gap-df;

		display: flex;
		flex-direction: column;
	}

	&__effects {
		height: 100%;
		overflow: auto;
	}

	&__envelope-container {
		padding: $gap-df;
	}
}
</style>
