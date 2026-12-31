
import type { Meta, StoryObj } from "@storybook/vue3";
import  VsDialog  from "./VsDialog.vue"



const meta: Meta<typeof VsDialog> = {
	title: 'VsDialog',
  component: VsDialog,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof VsDialog>;

export const Default: Story = {
	args: {},
	// async play({ canvasElement }) {
	//     const canvas = within(canvasElement)
	//     const container = canvas.getByTestId('vs-dialog')

	//     void expect(container).toBeTruthy()
	// },
};
