export default class SoundManager {
	constructor() {
		this.allSounds = new Map();
		this.audioContext = null;
	}

	getAudioContext() {
		if (!this.audioContext) {
			const AudioContextClass = window.AudioContext || window.webkitAudioContext;
			if (!AudioContextClass) throw new Error("Web Audio API is not supported in this browser.");
			this.audioContext = new AudioContextClass();
		}
		return this.audioContext;
	}

	getSound(sound) {
		return sound && sound.buffer ? sound : this.allSounds.get(sound);
	}

	async loadSound(url, name = url) {
		const response = await fetch(url);
		if (!response.ok) throw new Error(`Could not load sound: ${url}`);

		const buffer = await this.getAudioContext().decodeAudioData(await response.arrayBuffer());
		const sound = { name, buffer, source: null, gain: null, speed: 1, volume: 1, looping: false };
		this.allSounds.set(name, sound);
		return sound;
	}

	start(sound, speed = 1, volume = 1) {
		const entry = this.getSound(sound);
		if (!entry) throw new Error(`Sound not loaded: ${sound}`);

		const context = this.getAudioContext();
		const source = context.createBufferSource();
		const gain = context.createGain();
		source.buffer = entry.buffer;
		source.loop = entry.looping;
		source.playbackRate.value = speed;
		gain.gain.value = volume;
		source.connect(gain);
		gain.connect(context.destination);

		entry.source = source;
		entry.gain = gain;
		entry.speed = speed;
		entry.volume = volume;
		source.onended = () => {
			if (entry.source === source && !source.loop) {
				entry.source = null;
				entry.gain = null;
			}
		};
		source.start();
		return source;
	}

	stop(sound) {
		const entry = this.getSound(sound);
		if (!entry || !entry.source) return;
		const source = entry.source;
		entry.source = null;
		entry.gain = null;
		source.stop();
	}

	loop(sound) {
		const entry = this.getSound(sound);
		if (!entry) throw new Error(`Sound not loaded: ${sound}`);
		entry.looping = true;
		if (entry.source) entry.source.loop = true;
		else this.start(entry, entry.speed, entry.volume);
	}

	setSpeed(sound, speed) {
		const entry = this.getSound(sound);
		if (!entry) throw new Error(`Sound not loaded: ${sound}`);
		entry.speed = speed;
		if (entry.source) entry.source.playbackRate.setValueAtTime(speed, this.getAudioContext().currentTime);
	}

	setVolume(sound, volume) {
		const entry = this.getSound(sound);
		if (!entry) throw new Error(`Sound not loaded: ${sound}`);
		entry.volume = volume;
		if (entry.gain) entry.gain.gain.setValueAtTime(volume, this.getAudioContext().currentTime);
	}
}


