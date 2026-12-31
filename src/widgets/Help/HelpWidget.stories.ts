
import type { Meta, StoryObj } from "@storybook/vue3";
import  HelpWidget  from "./HelpWidget.vue"



const meta: Meta<typeof HelpWidget> = {
	title: 'HelpWidget',
  component: HelpWidget,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof HelpWidget>;

export const Default: Story = {
	args: {},
	// async play({ canvasElement }) {
	//     const canvas = within(canvasElement)
	//     const container = canvas.getByTestId('help')

	//     void expect(container).toBeTruthy()
	// },
};
