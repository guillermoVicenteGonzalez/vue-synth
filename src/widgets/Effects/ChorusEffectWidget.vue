<template>
	<EffectCard
		v-model="chorus.disabled"
		class="ChorusEffect"
		title="Chorus"
		:class="dynamicClass"
	>
		<template #body>
			<div class="ChorusEffect__body">
				<div class="ChorusEffect__controls">
					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">amount</VsChip>
						<CircleSlider
							v-model="chorus.amount"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_AMOUNT"
							:max="MAX_AMOUNT"
							:step="0.001"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">rate</VsChip>

						<CircleSlider
							v-model="chorus.rate"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_RATE"
							:max="MAX_RATE"
							:step="0.001"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">Delay 1</VsChip>

						<CircleSlider
							v-model="chorus.delay1"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_DELAY"
							:max="MAX_DELAY"
							:step="0.001"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">Delay 2</VsChip>

						<CircleSlider
							v-model="chorus.delay2"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_DELAY"
							:max="MAX_DELAY"
							:step="0.001"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">MIX</VsChip>

						<CircleSlider
							v-model="chorus.mix"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_MIX"
							:max="MAX_MIX"
							:step="0.1"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">voices</VsChip>
						<CircleSlider
							v-model="chorus.voices"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="0"
							:max="MAX_VOICES"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">{{ feedbackDelayText }}</VsChip>

						<CircleSlider
							v-model="chorus.feedbackDelay"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_FEEDBACK_DELAY"
							:max="MAX_FEEDBACK_DELAY"
							:step="0.001"
						></CircleSlider>
					</div>

					<div class="ChorusEffect__control">
						<VsChip class="ChorusEffect__chip">Feedback</VsChip>

						<CircleSlider
							v-model="chorus.feedback"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="MIN_FEEDBACK"
							:max="MAX_FEEDBACK"
							:step="0.01"
						></CircleSlider>
					</div>
				</div>
				<div class="ChorusEffect__filter-controls">
					<VsChip class="ChorusEffect__chip">Filter controls</VsChip>

					<div class="ChorusEffect__filter-controls__body">
						<VsSelector
							v-model="chorus.filterType"
							:items="filterTypes"
						></VsSelector>
						<CircleSlider
							v-model="chorus.filterCuttof"
							:size="circleSliderSize"
							:disabled="chorus.disabled"
							class="ChorusEffect__circle-slider"
							:fill-color="primaryColor"
							:min="0"
							:max="10000"
						></CircleSlider>
					</div>
				</div>
			</div>
		</template>

		<template #context-menu>
			<div class="ChorusEffect__context-menu">
				<ul>
					<li @click="chorus.resetEffect()">Reset effect</li>
				</ul>
			</div>
		</template>
	</EffectCard>
</template>

<script setup lang="ts">
import CircleSlider from "@/components/common/CircleSlider/CircleSlider.vue";
import VsChip from "@/components/common/VsChip/VsChip.vue";
import VsSelector from "@/components/common/VsSelector/VsSelector.vue";
import useCircleSliderSize from "@/composables/useCircleSliderSize";
import type ChorusEffect from "@/models/effects/ChorusEffect";
import {
	MAX_AMOUNT,
	MAX_DELAY,
	MAX_FEEDBACK,
	MAX_FEEDBACK_DELAY,
	MAX_MIX,
	MAX_RATE,
	MAX_VOICES,
	MIN_AMOUNT,
	MIN_DELAY,
	MIN_FEEDBACK,
	MIN_FEEDBACK_DELAY,
	MIN_MIX,
	MIN_RATE,
} from "@/models/effects/ChorusEffect";
import { computed } from "vue";
import EffectCard from "./EffectCard.vue";
import type { EffectWrapperVariants } from "./EffectWrapper.vue";

interface ChorusEffectWidgetProps {
	variant?: EffectWrapperVariants;
}

const { variant = "default" } = defineProps<ChorusEffectWidgetProps>();
const primaryColor = "#42d392";

const dynamicClass = computed(() => ({
	[`ChorusEffect--${variant}`]: variant,
}));

const feedbackDelayText = computed(() => {
	return variant === "minimal" ? "Fbck delay" : "Feedback Delay";
});

const filterTypes = ["lowpass", "highpass", "allpass", "bandpass"];
const chorus = defineModel<ChorusEffect>({ required: true });
const circleSliderSize = useCircleSliderSize();
</script>

<style lang="scss" scoped>
$responsive-chip-font-size: 1.4rem;

.ChorusEffect {
	&__body {
		display: flex;
		height: 100%;
		gap: $gap-df;
	}

	&__filter-controls {
		height: 100%;
		flex: 1 0 8rem;

		display: flex;
		flex-direction: column;
		gap: $gap-df;

		&__body {
			display: flex;
			align-items: center;
			gap: $gap-df;
		}
	}

	&__controls {
		gap: $gap-df;

		// width: 100%;
		flex: 1 1 45rem;
		height: 100%;
		display: grid;
		// grid-template-columns: repeat(2, 1fr);
		grid-template-rows: 2fr;
		grid-template-columns: repeat(4, 1fr);

		flex-direction: column;
		flex-wrap: wrap;
		justify-content: space-between;

		@include respond(tab-port) {
			gap: $gap-sm $gap-df;
		}
	}

	&__control {
		display: flex;
		flex-direction: column;
		gap: $gap-df;
		align-items: center;

		@include respond(tab-port) {
			gap: $gap-sm;
		}
	}

	&__chip {
		width: 100%;
		font-size: 1.6rem;
		text-align: center;

		@include respond(tab-port) {
			font-size: $responsive-chip-font-size;
		}
	}

	&__circle-slider {
		color: $text-color;
	}

	&__context-menu {
		@include contextMenu;
	}

	&--minimal {
		.ChorusEffect {
			&__filter-controls {
				&__body {
					flex-direction: column;
					align-items: center;
					justify-content: space-evenly;
				}
			}
		}
	}
}
</style>
