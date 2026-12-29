import { LFO } from "../LFO";
import { AudioEffect } from "./AudioEffect";

export const VOICE_RATE_SPREAD = 0.2;

export const MIN_DELAY = 0.0009;
export const MAX_DELAY = 0.05;

export const MIN_VOICES = 1;
export const MAX_VOICES = 16;
const DEFAULT_VOICES = 6;

export const MIN_RATE = 0.01;
export const MAX_RATE = 2;
const DEFAULT_RATE = 0.25;

export const MIN_AMOUNT = 0.0001;
export const MAX_AMOUNT = 0.01;
const DEFAULT_AMOUNT = 0.002;

export const MIN_GAIN = 0;
export const MAX_GAIN = 1;

export const MIN_SPREAD = 0;
export const MAX_SPREAD = 100;

export const MIN_MIX = 0;
export const MAX_MIX = 100;

export const MIN_FEEDBACK = 0;
export const MAX_FEEDBACK = 0.1;
const DEFAULT_FEEDBACK = 0.05;

export const MIN_FEEDBACK_DELAY = 0.1;
export const MAX_FEEDBACK_DELAY = 0.5;

export const DEFAULT_FEEDBACK_DELAY = 0.25;
const DEFAULT_DELAY_1 = 0.003;
const DEFAULT_DELAY_2 = 0.013;
const DEFAULT_MIX = 50;
const DEFAULT_FILTER_FREQUENCY = 350;
const DEFAULT_FILTER_TYPE: BiquadFilterType = "allpass";

class ChorusVoice {
	private lfo: LFO;
	private delayNode: DelayNode;
	private ctx: AudioContext;

	readonly input: AudioNode;
	readonly output: AudioNode;

	constructor(context: AudioContext, rate: number, amount: number) {
		this.ctx = context;
		this.delayNode = context.createDelay();
		this.lfo = new LFO(context);
		this.lfo.frequency = rate;
		this.lfo.amplitude = amount;
		this.lfo.connect(this.delayNode.delayTime);

		this.input = this.delayNode;
		this.output = this.delayNode;
	}

	set rate(rate: number) {
		this.lfo.frequency = rate;
	}

	set amount(amount: number) {
		this.lfo.amplitude = amount;
	}

	set delay(d: number) {
		this.delayNode.delayTime.value = d;
	}

	get delay() {
		return this.delayNode.delayTime.value;
	}

	setPhase(phase: number) {
		const real = new Float32Array([0, Math.sin(phase)]);
		const imaginary = new Float32Array([0, Math.cos(phase)]);

		this.lfo.oscillator.setPeriodicWave(
			this.ctx.createPeriodicWave(real, imaginary)
		);
	}

	destroy() {
		this.lfo.disconnectAll();
		this.lfo.oscillator.stop();
	}
}

export default class ChorusEffect extends AudioEffect {
	declare inputNode: AudioNode;
	declare exitNode: AudioNode;
	private voiceNodes: ChorusVoice[] = [];
	private context: AudioContext;
	private dryGain: GainNode;
	private wetGain: GainNode;
	private filter: BiquadFilterNode;
	private feedbackGain: GainNode;
	private feedbackDelayNode: DelayNode;

	private _delay1: number = MIN_DELAY;
	private _delay2: number = MAX_DELAY;
	private _mix: number = DEFAULT_MIX;
	private _rate: number = DEFAULT_RATE;
	private _amount: number = DEFAULT_AMOUNT;
	private _filterCutoff: number = DEFAULT_FILTER_FREQUENCY;
	private _filterType: BiquadFilterType = DEFAULT_FILTER_TYPE;

	constructor(ctx: AudioContext) {
		super();
		this.context = ctx;

		this.inputNode = ctx.createGain();
		this.exitNode = ctx.createGain();
		this.dryGain = ctx.createGain();
		this.wetGain = this.context.createGain();
		this.filter = ctx.createBiquadFilter();
		this.feedbackGain = ctx.createGain();
		this.feedbackDelayNode = ctx.createDelay();

		this.inputNode.connect(this.dryGain);
		this.dryGain.connect(this.exitNode);

		this.filter.connect(this.feedbackGain);
		this.filter.connect(this.wetGain);
		this.wetGain.connect(this.exitNode);

		this.feedbackGain.connect(this.feedbackDelayNode);
		this.feedbackDelayNode.connect(this.inputNode);

		this.filter.type = "allpass";

		this.voices = DEFAULT_VOICES;
		this.rate = DEFAULT_RATE;
		this.amount = DEFAULT_AMOUNT;
		this.delay1 = DEFAULT_DELAY_1;
		this.delay2 = DEFAULT_DELAY_2;
		this.feedback = DEFAULT_FEEDBACK;
		this.feedbackDelay = DEFAULT_FEEDBACK_DELAY;
		this.mix = DEFAULT_MIX;
	}

	private addVoice() {
		if (this.voiceNodes.length >= MAX_VOICES) return;

		const voice = new ChorusVoice(this.context, this._rate, this._amount);

		this.inputNode.connect(voice.input);
		voice.output.connect(this.filter);

		this.voiceNodes.push(voice);

		this.setupVoicesDelay();
	}

	private deleteVoice() {
		if (this.voiceNodes.length <= 1) return;

		const voice = this.voiceNodes.pop();
		if (!voice) return;

		//TODO: Plantear esto distinto
		this.inputNode.disconnect(voice.input);
		voice.output.disconnect(this.filter);
		voice.destroy();

		this.setupVoicesDelay();
	}

	//TODO: Revisar
	set voices(v: number) {
		const voicesAmount = Math.max(MIN_VOICES, Math.min(MAX_VOICES, v));
		const voiceDiff = voicesAmount - this.voiceNodes.length;

		if (voiceDiff < 0) {
			for (let i = 0; i < Math.abs(voiceDiff); i++) {
				this.deleteVoice();
			}
		} else {
			for (let i = 0; i < Math.abs(voiceDiff); i++) {
				this.addVoice();
			}
		}

		if (voiceDiff !== 0) {
			this.voiceNodes.forEach((voice, index) => {
				const voicePhase = (2 * Math.PI * index) / this.voices;
				voice.setPhase(voicePhase);
			});
			this.setupVoicesRate();
		}
	}

	get voices(): number {
		return this.voiceNodes.length;
	}

	/**
	 * Controls the speed (frequency) of the internal lfo
	 */
	set rate(r: number) {
		this._rate = Math.max(MIN_RATE, Math.min(MAX_RATE, r));
		this.setupVoicesRate();
	}

	get rate(): number {
		return this._rate;
	}

	private setupVoicesRate() {
		if (this.voices === 1) {
			this.voiceNodes[0].rate = this._rate;
			return;
		}

		const spread = Math.min(
			this._rate * VOICE_RATE_SPREAD,
			MAX_RATE - MIN_RATE
		);
		const lowestRate = Math.max(
			MIN_RATE,
			Math.min(this._rate - spread / 2, MAX_RATE - spread)
		);
		this.voiceNodes.forEach((voice, index) => {
			voice.rate = lowestRate + (spread * index) / (this.voices - 1);
		});
	}

	/**
	 * Determines how extreme the pitch and time modulation is
	 * For now just the time modulation e.g the amplitude of the LFO
	 */
	set amount(a: number) {
		this._amount = Math.max(MIN_AMOUNT, Math.min(MAX_AMOUNT, a));
		this.voiceNodes.forEach(voice => {
			voice.amount = this._amount;
		});
	}

	get amount(): number {
		return this._amount;
	}

	set delay1(d: number) {
		if (d < MIN_DELAY) {
			this.delay1 = MIN_DELAY;
			return;
		}

		if (d > MAX_DELAY) {
			this.delay1 = MAX_DELAY;
			return;
		}

		if (d > this.delay2) {
			this.delay1 = this.delay2;
			return;
		}

		this._delay1 = d;
		this.setupVoicesDelay();
	}

	get delay1(): number {
		return this._delay1;
	}

	set delay2(d: number) {
		if (d < MIN_DELAY) {
			this.delay2 = MIN_DELAY;
			return;
		}

		if (d > MAX_DELAY) {
			this.delay2 = MAX_DELAY;
			return;
		}

		if (d < this.delay1) {
			this.delay2 = this.delay1;
			return;
		}

		this._delay2 = d;
		this.setupVoicesDelay();
	}

	get delay2(): number {
		return this._delay2;
	}

	set mix(m: number) {
		this._mix = Math.max(MIN_MIX, Math.min(MAX_MIX, m));
		this.wetGain.gain.value = this._mix / 100;
		this.dryGain.gain.value = (MAX_MIX - this._mix) / 100;
	}

	get mix(): number {
		return this._mix;
	}

	set filterType(t: BiquadFilterType) {
		this.filter.type = t;
		this._filterType = t;
	}

	get filterType(): BiquadFilterType {
		return this._filterType;
	}

	set filterCuttof(c: number) {
		this.filter.frequency.value = c;
		this._filterCutoff = c;
	}

	get filterCuttof(): number {
		return this._filterCutoff;
	}

	private setupVoicesDelay() {
		const delayIncrement = (this.delay2 - this.delay1) / this.voices;

		this.voiceNodes.forEach((voice, index: number) => {
			voice.delay = this.delay1 + delayIncrement * index;
		});
	}

	set feedback(f: number) {
		this.feedbackGain.gain.value = Math.max(
			MIN_FEEDBACK,
			Math.min(MAX_FEEDBACK, f)
		);
	}

	get feedback(): number {
		return this.feedbackGain.gain.value;
	}

	set feedbackDelay(d: number) {
		this.feedbackDelayNode.delayTime.value = Math.max(
			MIN_FEEDBACK_DELAY,
			Math.min(MAX_FEEDBACK_DELAY, d)
		);
	}

	get feedbackDelay(): number {
		return this.feedbackDelayNode.delayTime.value;
	}

	protected onDisable(): void {
		try {
			this.wetGain.disconnect(this.exitNode);
			this.feedbackDelayNode.disconnect(this.inputNode);
			this.wetGain.gain.value = 0;
			this.dryGain.gain.value = 1;
		} catch (err) {
			console.error(err);
		}
	}

	protected onEnable(): void {
		try {
			this.mix = this._mix;
			this.wetGain.connect(this.exitNode);
			this.feedbackDelayNode.connect(this.inputNode);
		} catch (err) {
			console.error(err);
		}
	}

	resetEffect(): void {
		this.voices = DEFAULT_VOICES;
		this.rate = DEFAULT_RATE;
		this.amount = DEFAULT_AMOUNT;
		this.delay1 = DEFAULT_DELAY_1;
		this.delay2 = DEFAULT_DELAY_2;
		this.mix = DEFAULT_MIX;
		this.feedback = DEFAULT_FEEDBACK;
		this.feedbackDelay = DEFAULT_FEEDBACK_DELAY;
		this.filterType = DEFAULT_FILTER_TYPE;
		this.filterCuttof = DEFAULT_FILTER_FREQUENCY;
	}
}
