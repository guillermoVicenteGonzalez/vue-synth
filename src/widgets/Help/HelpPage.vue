<template>
	<div class="help-page">
		<h1 class="help-page__title">About</h1>

		<p class="help-page__paragraph">
			Synthero is a web based digital audio synthesizer. It is a passion project
			that waas born out of the curiosity to learn more about audio processing
			and to test my programming and frontend skills. It features:
		</p>

		<p class="help-page__paragraph">A help page is being built</p>

		<h2 class="help-page__section-title">Features:</h2>

		<ul class="help-page__list">
			<li>up to 5 oscillators</li>
			<li>up to 5 filters</li>
			<li>4 LFOS</li>
			<li>an envelope</li>
			<li>Midi connection</li>
			<li>A customizable metronome</li>
			<li>A recorder with 5 tracks</li>
			<li>Preset capabilities</li>
			<li>
				And the following effects:
				<ul class="help-page__list">
					<li>Reverb</li>
					<li>Distortion</li>
					<li>Delay</li>
					<li>Chorus</li>
					<li>Wah</li>
					<li>Flanger</li>
					<li>Global filter</li>
					<li>Compressor</li>
					<li>Equalizer</li>
				</ul>
			</li>
		</ul>

		<h2 class="help-page__section-title">Policy</h2>

		<p class="help-page__paragraph">
			Synthero is a completely free and open source project. It features no AI
			capabilities and was coded manually without any sort of generative AI or
			agent. Every bug, mistake is 100% human made. The project is not monetized
			in any way and will never be.
		</p>

		<p class="help-page__paragraph">
			The tech stack was kept at a minimum on purpose to make the project as
			"low level" as possible in order to expand it and maybe port it in the
			future. The only hard dependencies are Vue and typescript (and the browser
			environment)
		</p>

		<p class="help-page__paragraph">
			The source code can be found
			<a
				href="https://github.com/synthero/synthero"
				target="_blank"
				rel="noopener noreferrer"
				>here</a
			>.
		</p>
	</div>
</template>

<style lang="scss" scoped>
.help-page {
	width: 100%;
	height: 100%;
	overflow: auto;
	padding: $gap-bg;

	&__title {
		font-size: 2.4rem;
		font-weight: bold;
		margin-bottom: $gap-df;
	}

	&__section-title {
		font-size: 2rem;
		font-weight: bold;
		margin-bottom: $gap-df;
		margin-top: $gap-df;
	}

	&__paragraph {
		text-align: justify;
		font-size: 1.6rem;
		margin-bottom: $gap-bg;
	}

	&__list {
		margin-left: 4rem;
		font-size: 1.4rem;
	}
}
</style>
