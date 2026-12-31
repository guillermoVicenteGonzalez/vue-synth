<template>
	<div class="HelpWidget">
		<VsButton
			variant="round"
			class="HelpWidget__btn"
			@click="showHelpDialog = !showHelpDialog"
		>
			<InfoIcon class="HelpWidget__icon"></InfoIcon>
		</VsButton>

		<VsDialog :open="showHelpDialog" @close="showHelpDialog = false">
			<HelpPage></HelpPage>
		</VsDialog>
	</div>
</template>

<script setup lang="ts">
import VsButton from "@/components/common/VsButton/VsButton.vue";
import VsDialog from "@/components/common/VsDialog/VsDialog.vue";
import { InfoIcon } from "lucide-vue-next";
import { ref } from "vue";
import HelpPage from "./HelpPage.vue";

const showHelpDialog = ref(false);

// const {...} = defineProps<HelpWidgetProps>();
</script>

<style lang="scss" scoped>
$btn-size: 4rem;
$btn-size-sm: 3rem;

.HelpWidget {
	&__btn {
		display: block;
		background-color: $primary-color;
		width: $btn-size;
		height: $btn-size;

		padding: $gap-df;
		justify-self: center;
		display: block;
	}

	&__icon {
		@include iconButton;
		color: $tertiary-color;
		color: black;
	}
}
</style>
