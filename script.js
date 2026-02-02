// ===========================
// SOUND EFFECT UTILITIES
// ===========================

const soundManager = {
    play: function(soundId, volume = 0.1) {
        const audio = document.getElementById(soundId);
        if (audio) {
            audio.volume = volume;
            audio.currentTime = 0;
            audio.play().catch(err => console.log('Audio play failed:', err));
        }
    }
};

// ===========================
// TYPEWRITER EFFECT
// ===========================

function typeWriter(element, text, speed = 50, callback = null) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            soundManager.play('chimeSound', 0.05); // subtle sound per character
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

// ===========================
// STAR SPAWNING SYSTEM
// ===========================

function spawnStar(container) {
    const star = document.createElement('div');
    star.className = 'star';
    
    // Random position
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    star.style.left = left + '%';
    star.style.top = top + '%';
    
    // Random animation delay
    const delay = Math.random() * 2;
    star.style.animationDelay = delay + 's';
    
    container.appendChild(star);
    
    // Remove star after 15 seconds
    setTimeout(() => {
        if (star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, 15000);
}

function startStarSpawner() {
    const containers = document.querySelectorAll('.stars-container');
    
    containers.forEach(container => {
        // Spawn initial stars
        for (let i = 0; i < 20; i++) {
            spawnStar(container);
        }
        
        // Continue spawning in loop
        setInterval(() => {
            if (Math.random() < 0.5) { // 50% chance every 3-5 seconds
                spawnStar(container);
            }
        }, Math.random() * 2000 + 3000);
    });
}

// ===========================
// SCENE MANAGEMENT
// ===========================

function switchScene(fromScene, toScene) {
    fromScene.classList.remove('active');
    toScene.classList.add('active');
}

// ===========================
// APP INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Start star spawner
    startStarSpawner();
    
    // Homepage button
    document.getElementById('appraisalBtn').addEventListener('click', function() {
        soundManager.play('whooshSound', 0.2);
        const homepage = document.getElementById('homepage');
        const realm = document.getElementById('appraisalRealm');
        switchScene(homepage, realm);
        setTimeout(startDialogue, 600);
    });

    // Continue button
    document.getElementById('continuePrompt').addEventListener('click', function() {
        document.getElementById('introContainer').classList.add('hidden');
        document.getElementById('formContainer').classList.remove('hidden');
    });

    // Enter button
    document.getElementById('enterBtn').addEventListener('click', function() {
        const name = document.getElementById('nameInput').value.trim();
        const birthdate = document.getElementById('birthdateInput').value;
        if (name) {
            showResults(name, birthdate);
        }
    });
});

// ===========================
// DIALOGUE SYSTEM
// ===========================

function startDialogue() {
    const dialogueText = "Welcome mortal to the realm of witches, I shall look into your personality, and tell you important things about yourself and more, BE AWARE YOU WILL BE SPEECHLESS BUT ITS THE TRUTH!! HEHE";
    const dialogueElement = document.getElementById('dialogueText');
    typeWriter(dialogueElement, dialogueText, 30, function() {
        document.getElementById('continuePrompt').classList.remove('hidden');
    });
}

// ===========================
// RESULTS LOGIC
// ===========================

function showResults(name, birthdate) {
    document.getElementById('formContainer').classList.add('hidden');
    document.getElementById('resultsContainer').classList.remove('hidden');
    
    const logElement = document.getElementById('resultsLog');
    logElement.innerHTML = '';
    
    let resultText = '';
    if (name.toLowerCase() === 'om chauhan') {
        resultText = `Greetings, OM Chauhan! You are a visionary developer with a passion for creating immersive digital experiences. Your attention to detail and love for pixel art shines through in everything you do. Keep crafting those indie gems!`;
    } else {
        resultText = `Hello, ${name}! You possess a curious mind and a creative spirit. Your journey in life is filled with opportunities for growth and self-discovery. Embrace your unique path and let your inner light guide you.`;
    }
    
    typeWriter(logElement, resultText, 20);
}

function startIntroAnimation() {
    soundManager.play('chimeSound', 0.25);

    // The intro lines are already set up with animation delays in CSS
    // Wait for last line animation to finish (3.6s animation delay + 0.8s duration = 4.4s)
    const totalIntroTime = 4400;

    setTimeout(() => {
        showContinueButton();
    }, totalIntroTime);
}

// ===========================
// CONTINUE BUTTON LOGIC
// ===========================

function showContinueButton() {
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.classList.remove('hidden');
}

document.getElementById('continueBtn').addEventListener('click', function() {
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.classList.add('hidden');

    // Show form panel after a brief delay
    setTimeout(() => {
        showFormPanel();
    }, 300);
});

// ===========================
// FORM PANEL MANAGEMENT
// ===========================

function showFormPanel() {
    const formContainer = document.getElementById('formContainer');
    formContainer.classList.remove('hidden');
    formContainer.classList.add('visible');
}

// ===========================
// RESULTS LOGIC
// ===========================

function showResults(name, birthdate) {
    document.getElementById('formContainer').classList.add('hidden');
    document.getElementById('resultsContainer').classList.remove('hidden');
    
    const logElement = document.getElementById('resultsLog');
    logElement.innerHTML = '';
    
    let resultText = '';
    if (name.toLowerCase() === 'om chauhan') {
    resultText = `Chances to be Born Male: 79%

Personality:
Alright, you’re a genuinely unique soul — not in a dramatic way, just… different.
You switch between introvert and extrovert depending on the mood, the place, and the people.
You’re kind by default, quiet most of the time, and especially soft towards the weak.
You end up learning through mistakes again and again — feels like a curse, but it’s shaping you whether you like it or not.
You’re weirdly prone to nightmares from even mild spooky stuff, yet you still love horror because logic left the chat at some point :[
Also your extremely bad at remembering birthday let me ask you when's your mom's birthday speechless right?
Future:
Here’s the thing — the future is set in stone in one way and uncertain in another.
No matter who it is, the future can’t truly be predicted or changed.
Yeah, that actually aligns with modern science, not superstition.

Compatibility:
Someone around May 24 fits you best. Don’t ask why. It just does.
`;

}
else if (name.toLowerCase() === 'khush sharma') {
    resultText = `Chances to be Born Male: 88%

Personality Profile: The Popular High-Potential

Core Nature
• Naturally driven with a strong tendency toward leadership and initiative.
• Learns fast, adapts faster — capable of excelling across multiple fields when focused.
• Never misses a chance to have fun :D
• Confident 

Strengths
• Multi-talented; performs well even solo.
• Always there to help others like a big brother.
• Socially magnetic — popularity comes naturally.
• Strong sense of responsibility toward people he values.

Social Dynamic
• Often admired, sometimes envied — but no one sees the pain in your life
• Stands out effortlessly in groups.


Inner Conflict
• Prone to self-comparison, which drains momentum.


Remember child
• Compete only with your past self.
• Protect your mental health.
• realize there are people who care for you.`;
}
else if (name.toLowerCase() === 'keosha talwar') {
    resultText = `Chances to be Born Female: 68%

Personality:
Ah… you’re a person of change.
you’ll keep adapting, reshaping yourself into who you want to be.
But every change comes at a cost.
You’ll grow stronger on the outside, yet slowly hide your true emotions and feelings.
It may feel like strength, but deep down… you’re running away from parts of yourself.
You’ll lose interest in many things along the way

You’ll make many friends, but very few will be real.
Truth is, most won’t truly understand you.
Child, life won’t be easy on you.
There’s an 88% chance you’ll become a night owl 
Some may say you’ve hidden the child you once were…
But you and I both know the truth — you were never really a child.

Final Advice:
I won’t take more of your time.
You’ll make countless mistakes — bad environments, bad people, bad circles.
Let them teach you, not destroy you.
Be careful who you keep close…

Compatibility:
Honestly?
I can’t really read people like you.
Sorry mate.`;
}
else if (name.toLowerCase() === 'saanvi bisht') {
    resultText = `89% chance to be female
    
    OoOO… I can see. I CAN SEE 👀
You’ve been trying to change again and again in your life.
You want to become someone you can admire — and honestly?
Watching you change this much is kinda cute, child.

You don’t realise it yet, but being perfect isn’t the goal.
A little imperfection is actually ideal.
You overthink things you have no control over, and that’s where you lose your peace.
Slow down.

You’ve been blessed with a few good people around you.
You’re genuinely kind — the big-sister type.
That’s how I see your life, at least.

Problem:
Your only real enemy is your own negative thoughts.
Overthinking is a real war.
Many have fallen in this battle.
Yet winning it…
is as simple as a feat achieved by infants.

Strange, isn’t it?`;
}
else if (name.toLowerCase() === 'naitik gupta') {
    resultText = `Chances to be Born Male: 75%

Personality:
Ohhh… a devious one.
What are you exactly? A trickster?
You look so innocent on the outside, yet that mind of yours is straight-up evil 😭
Your kind LOVES planning — plots, schemes, backup plans for backup plans.

Anyway, here’s a bit about you:
You’re friends with almost everyone… if not everyone.
Not because you’re loud, but because you know how people work.
You live as if there are no restrictions.
You understand the difference between a score and a loss — and you play accordingly.
Somehow, you can share a hobby or two with almost anyone you meet.

There’s a 99.99% chance you’re a night-study person.
Dark room. Quiet mind. Peak thinking hours.

You have no fixed colours.
One day you’re the friendly guy.
Next day you’re the mastermind pulling strings.

Enough.
I’m done.
I refuse to see your past, present, or future anymore.
It’s too evil.
Have mercy, please. T-T`;
}
else if (name.toLowerCase() === 'apoorv aneja') {
    resultText = `Chances to be Born Male: 63%

Personality:
Oof… that’s a rough childhood.
Yet your heart is like a diamond — under all that pressure, it never broke.
You have my respect.

A person like you doesn’t really need a description.
You don’t discover who you are…
you MAKE who you are.

Compatibility:
Damn.
All I saw was fun.
No fixed interests, no limits — just vibes.
Interesting.`;
}


 else {
        resultText = `Please try again type your name and date of birth properly thanks for using out website!`;
    }
    
    typeWriter(logElement, resultText, 20);
}

