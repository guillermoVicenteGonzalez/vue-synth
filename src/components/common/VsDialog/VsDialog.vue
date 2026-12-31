<template>
	<dialog v-if="open" class="VsDialog">
		<VsCard ref="selfReference" class="VsDialog__content" variant="flat">
			<slot></slot>
		</VsCard>
	</dialog>
</template>

<script setup lang="ts">
import VsCard from "@/components/common/VsCard/VsCard.vue";
import useClickOutside from "@/composables/useClickOutside";
import { ref } from "vue";

interface VsDialogProps {
	open?: boolean;
	closeBtn?: boolean;
}

const { open = false } = defineProps<VsDialogProps>();
const selfReference = ref();

useClickOutside(selfReference, () => {
	if (open) emit("close");
});

const emit = defineEmits<(e: "close") => void>();
</script>

<style lang="scss" scoped>
$dialog-bg-color: rgba(0, 0, 0, 0.524);

.VsDialog {
	position: absolute;
	top: 0;
	left: 0;
	width: 100dvw;
	height: 100dvh;

	backdrop-filter: blur(0.5rem);
	background-color: $dialog-bg-color;

	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 1000;

	&__content {
		z-index: 1000;

		width: 70%;
		height: 50%;

		padding: $gap-bg;
		border: none;

		color: $text-color;
		background-color: $bg-color-3;

		overflow: hidden;
	}

	// transform: translate(-50%, -50%);
}
:where(.VsDialog) {
}
</style>
