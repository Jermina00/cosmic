// js/storyData.js

export const stories = {
    luma: [
        {
            text: [
                "In the depths of space lies the Sun, my home — the hottest place in the entire solar system!",
            ],
            videos: ["vidL1"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 } 
        },
        {
            text: [
                "I am a Solar Flare — a burst of light and energy!",
            ],
            videos: ["vidL2"],
            interactive: ["btn-next"],
            audio: { music: 'sol', volume: 0.5 } 
        },
        {
            text: ["Imagine a giant, glowing ball made of superheated gas we call plasma."],
            videos: ["vidL3"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 } 
        },
        {
            text: [
                "Inside this ball, the particles are like tiny dancers moving at incredible speeds.",
                "They create invisible threads called magnetic fields.",
            ],
            videos: ["vidL4"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "Sometimes, they get so tangled that they snap! And when that happens..."
            ],
            videos: ["vidL5"],
            interactive: ["btn-next"],
            audio: { music: 'misterio', volume: 0.6 } 
        },
        {
            text: [
                "BOOM! That’s when I appear!"
            ],
            videos: ["vidL6"],
            interactive: ["btn-next"],
            audio: { music: 'misterio', sfx: 'boom', volume: 0.6 } 
        },
        {
            text: [
                "But I don’t travel alone. Sometimes I’m joined by my friends:",
                "The Radiation Storms — they’re like speedy sprinters racing through space!",
                "And the Coronal Mass Ejections (CME) — giant clouds of plasma bursting into space!"
            ],
            videos: ["vidL6"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "Together, we make up a solar storm! We’re powerful — but don’t be scared!",
            ],
            videos: ["vidL7"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "It’s time to protect Earth! Drag the shield over the planet."
            ],
            videos: [],
            interactive: ["interactive-drag-earth-shield"],
            audio: { music: 'misterio', volume: 0.6 }
        },
        {
            text: ["Earth protected! You did it! The planet has an amazing shield called the magnetosphere."],
            videos: ["earth-protected"],
            interactive: ["btn-next"], 
            audio: { music: 'feliz', volume: 0.5 }
        },
        {
            text: [
                "Do you want to learn how solar storms affect us in space and on Earth? Keep playing!"
            ],
            videos: ["vidL8"],
            interactive: ["btn-end"],
            audio: { music: 'misterio', volume: 0.5 }
        },
    ],

    aisha: [
        {
            text: [
                "Greetings from space! I’m Captain Aisha, and my office is thousands of kilometers away from Earth.",
                "Up here, we don’t have the super shield that protects you down there."
            ],
            videos: ["videA1"],
            interactive: ["btn-next"],
            audio: { music: 'sfx_static', volume: 0.4 } 
        },
        {
            text: [
                "When Luma and her friends get close, I have to be very careful.",
                "Their energetic particles can pass through my spacecraft… and even my body!"
            ],
            videos: ["vidA2"],
            interactive: ["btn-next"],
            audio: { music: 'espacial', volume: 0.4 }
        },
        {
            text: [
                "That’s why scientists on Earth warn us when a storm is coming — so I can move to a safe shelter."
            ],
            videos: ["vidA3"],
            interactive: ["btn-next"],
            audio: { music: 'misterio', volume: 0.4 } 
        },
        {
            text: [
                "Do you know what else solar storms can damage? Our satellites!",
                "Satellites are our eyes and ears in space.",
                "They give us GPS, phone signals, and even weather information."
            ],
            videos: ["vidA4"], 
            interactive: ["btn-next"],
            audio: { music: 'misterio', volume: 0.4 }
        },
        {
            text: ["Alert! A solar flare is heading toward this satellite. Can you activate safe mode to protect it?, Drag the shield over the satellite."],
            videos: ["flare-background"],
            interactive: ["interactive-drag-flare-satellite"], 
            audio: { music: 'alerta', volume: 0.5 }
        },
        {
            text: ["Phew, that was close! Thanks to your help, the satellite is safe."],
            videos: ["satellite-damaged"],
            interactive: ["btn-next"],
            audio: { music: 'feliz', volume: 0.5 }
        },
        {
            text: [
                "If a strong storm damages them, GPS could go crazy and we could even lose communication!",
                "That’s why we watch the Sun every single day — like a baby!"
            ],
            videos: ["vidA3"], 
            interactive: ["btn-end"],
            audio: { music: 'music', volume: 0.4 }
        }
    ],

    sebas: [
        {
            text: [
                "Here on Earth, the magnetosphere protects us from most of the Sun’s radiation.",
                "But when powerful solar storms happen, their effects can even be felt down here!"
            ],
            videos: ["vidS1"], 
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 } 
        },
        {
            text: [
                "Did you know that during a huge solar flare, power failures can happen in some parts of the world?",
                "The currents traveling through the atmosphere can overload cables and transformers."
            ],
            videos: ["vidS2"],
            interactive: ["btn-next"],
            nextStep: 4, 
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "GPS can also get confused, and satellite signals may take longer to arrive or drift away."
            ],
            interactive: ["btn-next"], 
            videos: ["vidS3"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "That’s why studying the Sun is so important — it helps us predict when these events will happen and warn Earth before the energy arrives."
            ],
            videos: ["vidS4"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "Despite everything, solar storms also bring something wonderful: auroras, those magical lights that dance across the skies near the poles."
            ],
            videos: ["vidS5"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.7 }
        },
        {
            text: [
                "The Sun is powerful, but it’s also our great friend.",
                "Without it, there would be no life, no light… and no stories to tell."
            ],
            videos: ["vidL2"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: ["🤫 Let me tell you a secret…"],
            videos: ["vidS6"], 
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.6 }
        },
        {
            text: [
                "Many years ago, during the Cold War, humans carried out high-altitude nuclear explosions.",
                "That radiation caused auroras to appear in places where they normally shouldn’t — even near the equator!"
            ],
            videos: ["vidS6"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.6 }
        },
        {
            text: [
                "Today, that data helps scientists better understand space weather."
            ],
            videos: ["vidS6"],
            interactive: ["btn-next"],
            audio: { music: 'music', volume: 0.5 }
        },
        {
            text: [
                "Wow, you did it! Space weather has no secrets from you now. Want to start the journey again?"
            ],
            videos: ["vidS7"],
            interactive: ["btn-end"],
            audio: { music: 'feliz', volume: 0.7 }
        },
    ],
};
