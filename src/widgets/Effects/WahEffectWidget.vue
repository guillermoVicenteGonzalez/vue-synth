<template>
	<EffectCard
		v-model="wah.disabled"
		title="WAH"
		class="WahEffect"
		:class="dynamicClass"
	>
		<template #body>
			<div class="WahEffect__body">
				<div class="WahEffect__left">
					<div class="WahEffect__control">
						<VsChip class="WahEffect__chip">Speed</VsChip>
						<CircleSlider
							v-model="wah.speed"
							:size="circleSliderSize"
							class="WahEffect__slider"
							:disabled="isSpeedDisabled"
							:step="0.1"
							:min="MIN_WAH_SPEED"
							:max="MAX_WAH_SPEED"
						></CircleSlider>
					</div>
					<div class="WahEffect__control">
						<VsChip class="WahEffect__chip">Depth</VsChip>
						<CircleSlider
							v-model="wah.depth"
							:size="circleSliderSize"
							class="WahEffect__slider"
							:disabled="isDepthDisabled"
							:min="MIN_WAH_DEPTH"
							:max="MAX_WAH_DEPTH"
						></CircleSlider>
					</div>
					<div class="WahEffect__control">
						<VsChip class="WahEffect__chip">Cutoff</VsChip>
						<CircleSlider
							v-model="wah.cutoff"
							:size="circleSliderSize"
							:disabled="wah.disabled"
							class="WahEffect__slider"
							:min="MIN_WAH_CUTOFF"
							:max="MAX_WAH_CUTOFF"
						></CircleSlider>
					</div>
					<div class="WahEffect__control">
						<VsChip class="WahEffect__chip">Delay</VsChip>
						<CircleSlider
							v-model="wah.delay"
							:size="circleSliderSize"
							:disabled="wah.disabled"
							class="WahEffect__slider"
							:min="MIN_WAH_DELAY"
							:max="MAX_WAH_DELAY"
							:step="0.01"
						></CircleSlider>
					</div>
					<div class="WahEffect__control">
						<VsChip class="WahEffect__chip">Mix</VsChip>
						<CircleSlider
							v-model="wah.mix"
							:size="circleSliderSize"
							:disabled="wah.disabled"
							class="WahEffect__slider"
							:min="MIN_WAH_MIX"
							:max="MAX_WAH_MIX"
						></CircleSlider>
					</div>

					<div
						class="WahEffect__selectors WahEffect__control"
						v-if="variant === 'minimal'"
					>
						<VsChip class="WahEffect__chip">Mix</VsChip>

						<VsSelector
							v-model="wah.type"
							class="WahEffect__selector"
							:items="Object.values(WahTypes)"
						></VsSelector>
						<VsSelector
							v-model="wah.lfoForm"
							class="WahEffect__selector"
							:items="Object.values(waveForms)"
						></VsSelector>
					</div>
				</div>

				<div class="WahEffect__right" v-if="variant != 'minimal'">
					<div class="WahEffect__selectors">
						<VsSelector
							v-model="wah.type"
							class="WahEffect__selector"
							:items="Object.values(WahTypes)"
						></VsSelector>
						<VsSelector
							v-model="wah.lfoForm"
							class="WahEffect__selector"
							:items="Object.values(waveForms)"
						></VsSelector>
					</div>

					<div class="WahEffect__visualization">
						<WaveCanvas
							:line-color="lineColor"
							:line-width="10"
							:wave="wah.lfoWave"
							:canvas-height="3000"
							:canvas-width="4000"
						></WaveCanvas>
					</div>
				</div>
			</div>
		</template>

		<template #context-menu>
			<div class="WahEffect__context-menu">
				<ul>
					<li @click="wah.resetEffect()">Reset effect</li>
				</ul>
			</div>
		</template>
	</EffectCard>
</template>

<script lang="ts" setup>
import CircleSlider from "@/components/common/CircleSlider/CircleSlider.vue";
import VsChip from "@/components/common/VsChip/VsChip.vue";
import WahEffect, {
	MAX_WAH_CUTOFF,
	MAX_WAH_DELAY,
	MAX_WAH_DEPTH,
	MAX_WAH_MIX,
	MAX_WAH_SPEED,
	MIN_WAH_CUTOFF,
	MIN_WAH_DELAY,
	MIN_WAH_DEPTH,
	MIN_WAH_MIX,
	MIN_WAH_SPEED,
	WahTypes,
} from "@/models/effects/WahEffect";
import type { EffectWrapperVariants } from "./EffectWrapper.vue";

import VsSelector from "@/components/common/VsSelector/VsSelector.vue";
import WaveCanvas from "@/components/waves/WaveCanvas/WaveCanvas.vue";
import useCircleSliderSize from "@/composables/useCircleSliderSize";
import { waveForms } from "@/models/wave";
import { computed } from "vue";
import EffectCard from "./EffectCard.vue";

interface WahEffectWidgetProps {
	variant?: EffectWrapperVariants;
}

const { variant = "default" } = defineProps<WahEffectWidgetProps>();

const lineColor = "#F20BC6";

const wah = defineModel<WahEffect>({ required: true });
const isDepthDisabled = computed(
	() => wah.value.disabled || wah.value.type == WahTypes.tremolo
);
const isSpeedDisabled = computed(
	() => wah.value.disabled || wah.value.type == WahTypes.tremolo
);

const dynamicClass = computed(() => ({
	[`WahEffect--${variant}`]: variant,
}));

const circleSliderSize = useCircleSliderSize();
</script>

<style lang="scss" scoped>
.WahEffect {
	&__body {
		display: flex;
		width: 100%;
		height: 100%;
		gap: $gap-df;
	}

	&__left {
		align-self: center;
		justify-self: center;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: $gap-df;

		flex-direction: column;
		flex-wrap: wrap;
		height: 100%;
		flex: 1 0 40rem;

		@include respond(tab-port) {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr;
			grid-template-rows: 1fr 1fr;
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

	&__selectors {
		display: flex;
		gap: $gap-df;
	}

	&__right {
		flex: 1 1 100%;
		display: flex;
		flex-direction: column;
		gap: $gap-df;
	}

	&__visualization {
		flex: 1 1 100%;
		background-color: $bg-color-1;
		gap: $gap-df;
		border-radius: 0.5rem;
		overflow: hidden;
	}

	&__chip {
		font-size: 1.6rem;
		width: 100%;
		text-align: center;
	}

	// &__selector > *,
	// &__chip {
	// 	@include respond(tab-port) {
	// 		font-size: 1.3rem;
	// 	}
	// }

	&__slider {
		color: $text-color;
	}

	&__context-menu {
		@include contextMenu;
	}

	&--minimal {
		//hacer clase dinamica etc
		.WahEffect {
			&__selectors {
				display: flex;
				flex-direction: column;
				// justify-content: space-around;
				align-items: center;
				height: 100%;

				padding-bottom: 1rem;
			}
		}
	}
}
</style>
