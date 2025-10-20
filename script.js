// Elements
const name1 = document.getElementById('name1');
const name2 = document.getElementById('name2');
const calculateBtn = document.getElementById('calculateBtn');
const surpriseBtn = document.getElementById('surpriseBtn');
const resetBtn = document.getElementById('resetBtn');
const shareBtn = document.getElementById('shareBtn');
const percentage = document.getElementById('percentage');
const gauge = document.getElementById('gauge');
const headline = document.getElementById('headline');
const subline = document.getElementById('subline');
const badges = document.getElementById('badges');
const toast = document.getElementById('toast');
const moodBtns = document.querySelectorAll('.mood-btn');

let currentMood = 'silly';
let lastPair = -1;

// Sample name pairs for surprise feature
const namePairs = [
  ['Emma', 'Liam'], ['Olivia', 'Noah'], ['Ava', 'Elijah'],
  ['Sophia', 'James'], ['Isabella', 'Oliver'], ['Mia', 'Lucas'],
  ['Charlotte', 'Mason'], ['Amelia', 'Logan'], ['Harper', 'Ethan'],
  ['Luna', 'Sebastian'], ['Zoe', 'Alexander'], ['Aria', 'Benjamin'],
  ['Scarlett', 'William'], ['Madison', 'Henry'], ['Lily', 'Jackson']
];

// Message variations for each tier
const messages = {
  cosmic: {
    headlines: [
      '🔥 {n1} & {n2} = PURE DESTINY!',
      '✨ {n1} & {n2} = WRITTEN IN THE STARS!',
      '💫 COSMIC CONNECTION DETECTED!',
      '🌌 {n1} & {n2} = UNIVERSE APPROVED!',
      '⭐ ABSOLUTE PERFECTION FOUND!'
    ],
    sublines: [
      'This is literally written in the stars. Universe-level compatibility detected! 🌌',
      'The cosmos literally aligned for this moment. This is LEGENDARY! 🎆',
      'Scientists are baffled. This level of compatibility shouldn\'t be possible! 🔬',
      'Every star in the galaxy just pointed at you two. Incredible! ✨',
      'The universe just sent a confirmation email. You two are MEANT TO BE! 📧'
    ],
    badges: [
      '<span class="badge">💫 Cosmic Match</span><span class="badge">♾️ Infinite Love</span>',
      '<span class="badge">🌌 Universal</span><span class="badge">✨ Destiny</span>',
      '<span class="badge">⭐ Perfect</span><span class="badge">🔥 Legendary</span>',
      '<span class="badge">💎 Flawless</span><span class="badge">🎯 Bullseye</span>'
    ]
  },
  soulmate: {
    headlines: [
      '💘 SOULMATE ALERT!',
      '❤️‍🔥 {n1} & {n2} ARE ENDGAME!',
      '💝 ONCE IN A LIFETIME MATCH!',
      '🎆 JACKPOT COMPATIBILITY!',
      '💖 {n1} + {n2} = MAGIC!'
    ],
    sublines: [
      '{n1} and {n2} have that once-in-a-lifetime chemistry! 🎆',
      'This connection is SO strong it broke our calculator! Had to recalibrate! 💥',
      'The algorithm just did a happy dance. This is EXCEPTIONAL! 💃',
      'Cupid just retired. His work here is done! 🏹',
      'This is the kind of match that makes rom-coms jealous! 🎬'
    ],
    badges: [
      '<span class="badge">✨ Soulmates</span><span class="badge">🔥 Electric</span>',
      '<span class="badge">💘 Perfect Pair</span><span class="badge">⚡ Lightning</span>',
      '<span class="badge">🎯 Jackpot</span><span class="badge">💎 Rare</span>',
      '<span class="badge">🌟 Stellar</span><span class="badge">❤️‍🔥 Fire</span>'
    ]
  },
  amazing: {
    headlines: [
      '💞 Seriously Amazing!',
      '🌟 {n1} & {n2} = POWER COUPLE!',
      '⚡ ELECTRIC CHEMISTRY!',
      '✨ STUNNING COMPATIBILITY!',
      '💕 RELATIONSHIP GOALS!'
    ],
    sublines: [
      'The vibe is immaculate! This connection has serious potential. 🌟',
      'This compatibility score is genuinely impressive. Well done! 👏',
      '{n1} and {n2} could totally make it work. The data doesn\'t lie! 📊',
      'Our algorithm is giving this TWO THUMBS UP! 👍👍',
      'This is the kind of match that makes people write songs! 🎵'
    ],
    badges: [
      '<span class="badge">💕 Power Couple</span><span class="badge">⚡ High Voltage</span>',
      '<span class="badge">🌟 Amazing</span><span class="badge">✨ Bright Future</span>',
      '<span class="badge">🔥 Hot Match</span><span class="badge">💪 Strong</span>',
      '<span class="badge">🎯 Great Pick</span><span class="badge">💖 Solid</span>'
    ]
  },
  promising: {
    headlines: [
      '💫 Good Energy Here!',
      '☕ {n1} & {n2} BREWING SOMETHING!',
      '🌱 POTENTIAL DETECTED!',
      '👀 THIS COULD WORK!',
      '✨ INTERESTING MATCH!'
    ],
    sublines: [
      'There\'s definitely something brewing! Worth exploring for sure. ☕',
      'Not bad at all! This has potential written all over it. 📝',
      'The chemistry is there - just needs a little spark! 🔥',
      '{n1} and {n2} might surprise everyone. Give it a shot! 🎲',
      'Our sensors are picking up some positive vibes here! 📡'
    ],
    badges: [
      '<span class="badge">👍 Promising</span><span class="badge">🌱 Growing</span>',
      '<span class="badge">✨ Potential</span><span class="badge">🎯 Viable</span>',
      '<span class="badge">☕ Brewing</span><span class="badge">💚 Fresh</span>',
      '<span class="badge">🌟 Hopeful</span><span class="badge">🔮 Maybe</span>'
    ]
  },
  friendship: {
    headlines: [
      '🤝 Friendship Vibes!',
      '😊 {n1} & {n2} = BESTIE ENERGY!',
      '👯 FRIEND ZONE CHAMPIONS!',
      '🎮 SQUAD GOALS!',
      '💛 PLATONIC PERFECTION!'
    ],
    sublines: [
      'Perfect foundation for an epic friendship! Sometimes that\'s even better. 🎮',
      'Romance? Maybe not. Best friends forever? ABSOLUTELY! 👯',
      'The algorithm says: friendship is the real treasure here! 💰',
      '{n1} and {n2} would make amazing partners in crime! 🕵️',
      'Some of the best relationships start as friendships anyway! 🌈'
    ],
    badges: [
      '<span class="badge">😊 Besties</span><span class="badge">🎯 Platonic Goals</span>',
      '<span class="badge">🤝 Friends</span><span class="badge">💛 Golden</span>',
      '<span class="badge">👯 Squad</span><span class="badge">🎮 Gaming Buddies</span>',
      '<span class="badge">💚 Wholesome</span><span class="badge">🌈 Vibes</span>'
    ]
  },
  low: {
    headlines: [
      '😅 Not Quite There...',
      '🤷 {n1} & {n2} = DIFFERENT PATHS',
      '👋 MAYBE NEXT TIME!',
      '🎲 KEEP SEARCHING!',
      '💭 NOT THE ONE...'
    ],
    sublines: [
      'The algorithm says keep searching! Your match is out there somewhere. 🔍',
      'Sometimes the universe says "not this one" and that\'s okay! 🌍',
      'This combination didn\'t quite hit the mark. Try again! 🎯',
      '{n1} and {n2} might want to explore other options... 🗺️',
      'The chemistry lab results came back... it\'s a no from us! 🧪'
    ],
    badges: [
      '<span class="badge">👋 Pass</span><span class="badge">🎲 Try Again</span>',
      '<span class="badge">🤷 Nope</span><span class="badge">🔍 Keep Looking</span>',
      '<span class="badge">💭 Maybe Not</span><span class="badge">🌊 Move On</span>',
      '<span class="badge">🚫 Not It</span><span class="badge">✨ Next</span>'
    ]
  }
};

// Mood-specific flair variations
const moodFlair = {
  romantic: {
    high: [
      ' - absolutely magical and enchanting! 💕',
      ' - like a fairytale come true! 💝',
      ' - cupid is literally crying tears of joy! 💘',
      ' - romance novels could never! 📖💕',
      ' - Shakespeare just added you to his sonnets! ✍️💖'
    ],
    medium: [
      ' Love is definitely in the air! 💕',
      ' Cupid approves this message! 💘',
      ' Romance is blooming beautifully! 🌹',
      ' The heart wants what it wants! 💝',
      ' Love finds a way! 💖'
    ],
    low: [
      ' But love comes in many forms! 💝',
      ' Every heart finds its match eventually! 💕',
      ' Keep your heart open to possibilities! 💘',
      ' Love is patient and kind! 💖',
      ' Your romantic journey continues! 🌹'
    ]
  },
  dramatic: {
    cosmic: [
      'THE UNIVERSE ITSELF CANNOT DENY THIS TRUTH! 🎭⚡',
      'BEHOLD! THE GREATEST LOVE STORY EVER TOLD! 🎬✨',
      'THE HEAVENS WEEP WITH JOY AT THIS UNION! 🌌😭',
      'FATE HAS SPOKEN AND IT IS GLORIOUS! 🎭🔥',
      'ALL OF HISTORY LED TO THIS MOMENT! 📜⭐'
    ],
    high: [
      'THE STARS THEMSELVES ALIGNED FOR THIS! 🎭🌟',
      'DESTINY SCREAMS YOUR NAMES IN UNISON! 🎬💫',
      'THE FATES HAVE WOVEN YOUR THREADS TOGETHER! 🧵✨',
      'THIS IS THE STUFF LEGENDS ARE MADE OF! 📖🔥',
      'CUPID JUST QUIT - HIS MASTERPIECE IS COMPLETE! 🏹🎭'
    ],
    medium: [
      'A TALE OF MODERATE PASSION UNFOLDS! 🎭',
      'THE DRAMA IS REAL, THE POTENTIAL IS THERE! 🎬',
      'A PROMISING SAGA BEGINS TO TAKE SHAPE! 📖',
      'THE STAGE IS SET FOR SOMETHING INTERESTING! 🎪',
      'ACT TWO COULD BE SPECTACULAR! 🎭✨'
    ],
    low: [
      'The tragedy! The heartbreak! ' ,
      'ALAS! THE UNIVERSE SAYS NAY! 🎭💔',
      'OH THE HUMANITY! IT WAS NOT MEANT TO BE! 😱🎬',
      'THE CURTAIN FALLS ON THIS POSSIBILITY! 🎭👋',
      'A SHAKESPEAREAN TRAGEDY IN THE MAKING! 📖😢',
      'THE ORACLE HAS SPOKEN - MOVE ALONG! 🔮🎭'
    ]
  },
  silly: {
    high: [
      ' Our algorithm is doing the happy dance! 💃😄',
      ' Even our servers are blushing! 🖥️😊',
      ' The calculator needed a cold shower after this one! 🚿😆',
      ' We\'ve alerted the love police - this is TOO good! 🚨😄',
      ' Our AI just learned what "goals" means! 🤖💯'
    ],
    medium: [
      ' Not bad, not bad at all! 😊',
      ' We\'re cautiously optimistic here! 🤔😄',
      ' The vibes are definitely vibing! ✨😆',
      ' Solid score, would calculate again! 🎯😊',
      ' Our algorithm gives this a thumbs up! 👍😄'
    ],
    low: [
      ' But hey, at least you tried! 😅',
      ' The algorithm has spoken, better luck next time! 🎲😊',
      ' Sometimes the math just doesn\'t math! 🧮😆',
      ' On to the next adventure! 🚀😄',
      ' The universe said "lol nope" 😂🤷'
    ]
  }
};

// Create floating hearts background
function createHearts() {
  const heartsContainer = document.getElementById('heartsBackground');
  const hearts = ['💕', '💖', '💗', '💓', '💝', '💞'];
  
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 15 + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heartsContainer.appendChild(heart);
  }
}

createHearts();

// Mood selector
moodBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    moodBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMood = btn.dataset.mood;
  });
});

// Normalize name (remove spaces, special chars, lowercase)
function normalizeName(name) {
  return name.toLowerCase().replace(/[^a-z]/g, '');
}

// Calculate love percentage using improved FLAMES-inspired algorithm
function calculateLove(name1, name2) {
  const n1 = normalizeName(name1);
  const n2 = normalizeName(name2);
  
  if (!n1 || !n2) return 0;
  
  // Easter egg: identical names = 100%
  if (n1 === n2) return 100;
  
  // Create character frequency maps
  const freq1 = {};
  const freq2 = {};
  
  for (let char of n1) {
    freq1[char] = (freq1[char] || 0) + 1;
  }
  
  for (let char of n2) {
    freq2[char] = (freq2[char] || 0) + 1;
  }
  
  // Find common characters and remove them (FLAMES method)
  let remainingCount = 0;
  const allChars = new Set([...n1, ...n2]);
  
  for (let char of allChars) {
    const count1 = freq1[char] || 0;
    const count2 = freq2[char] || 0;
    
    // Add the difference (uncommon occurrences)
    remainingCount += Math.abs(count1 - count2);
  }
  
  // If all characters matched perfectly
  if (remainingCount === 0) return 95;
  
  // Reduce large numbers using digit sum
  let current = remainingCount;
  while (current > 100) {
    let sum = 0;
    const digits = current.toString().split('').map(Number);
    for (let digit of digits) {
      sum += digit;
    }
    current = sum;
  }
  
  // Calculate length harmony bonus
  const lengthDiff = Math.abs(n1.length - n2.length);
  const harmonyBonus = Math.max(0, 15 - lengthDiff * 2);
  
  // Calculate base compatibility
  let compatibility = 100 - (remainingCount * 3);
  
  // Apply bonuses and bounds
  compatibility = Math.max(5, Math.min(100, compatibility + harmonyBonus));
  
  // Add deterministic variance based on name characteristics
  const nameHash = (n1 + n2).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const variance = (nameHash % 15) - 7; // -7 to +7 range
  
  compatibility = Math.max(1, Math.min(100, Math.round(compatibility + variance)));
  
  return compatibility;
}

// Animate gauge with smooth easing
function animateGauge(targetPercent) {
  let current = 0;
  const duration = 1500; // 1.5 seconds
  const startTime = Date.now();
  
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  
  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutCubic(progress);
    
    current = Math.round(targetPercent * easedProgress);
    updateGauge(current);
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}

// Update gauge display
function updateGauge(percent) {
  percentage.textContent = percent + '%';
  
  // Add glow effect for high compatibility
  if (percent >= 75) {
    percentage.classList.add('high');
  } else {
    percentage.classList.remove('high');
  }
  
  // Update gauge gradient based on percentage
  const hue1 = 330; // Pink
  const hue2 = 270; // Purple
  const hue3 = 160; // Cyan
  
  gauge.style.background = `conic-gradient(
    hsl(${hue1}, 100%, 60%) 0deg,
    hsl(${hue2}, 80%, 60%) ${percent * 1.8}deg,
    hsl(${hue3}, 100%, 60%) ${percent * 3.6}deg,
    rgba(255, 255, 255, 0.05) ${percent * 3.6}deg
  )`;
}

// Get random item from array
function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Show result message with personality and variations
function showMessage(percent, n1, n2) {
  const name1Display = n1.trim() || 'You';
  const name2Display = n2.trim() || 'Them';
  
  let messageSet, headlineText, sublineText, badgeHTML;
  
  // Determine message tier
  if (percent >= 95) {
    messageSet = messages.cosmic;
  } else if (percent >= 85) {
    messageSet = messages.soulmate;
  } else if (percent >= 70) {
    messageSet = messages.amazing;
  } else if (percent >= 55) {
    messageSet = messages.promising;
  } else if (percent >= 35) {
    messageSet = messages.friendship;
  } else {
    messageSet = messages.low;
  }
  
  // Get random variations
  headlineText = getRandom(messageSet.headlines)
    .replace('{n1}', name1Display)
    .replace('{n2}', name2Display);
  
  sublineText = getRandom(messageSet.sublines)
    .replace('{n1}', name1Display)
    .replace('{n2}', name2Display);
  
  badgeHTML = getRandom(messageSet.badges);
  
  // Add mood-specific flair with variations
  if (currentMood === 'romantic') {
    if (percent >= 85) {
      sublineText = sublineText.replace(/[!.] [^!.]*$/, getRandom(moodFlair.romantic.high));
    } else if (percent >= 55) {
      sublineText += getRandom(moodFlair.romantic.medium);
    } else {
      sublineText += getRandom(moodFlair.romantic.low);
    }
  } else if (currentMood === 'dramatic') {
    if (percent >= 95) {
      sublineText = getRandom(moodFlair.dramatic.cosmic);
    } else if (percent >= 70) {
      sublineText = getRandom(moodFlair.dramatic.high);
    } else if (percent >= 40) {
      sublineText += getRandom(moodFlair.dramatic.medium);
    } else {
      const dramaticLow = getRandom(moodFlair.dramatic.low);
      if (dramaticLow.startsWith('The tragedy')) {
        sublineText = dramaticLow + sublineText;
      } else {
        sublineText = dramaticLow;
      }
    }
  } else { // silly mode
    if (percent >= 70) {
      sublineText += getRandom(moodFlair.silly.high);
    } else if (percent >= 40) {
      sublineText += getRandom(moodFlair.silly.medium);
    } else {
      sublineText += getRandom(moodFlair.silly.low);
    }
  }
  
  headline.textContent = headlineText;
  subline.textContent = sublineText;
  badges.innerHTML = badgeHTML;
  
  // Add haptic feedback on mobile if available
  if ('vibrate' in navigator && percent >= 85) {
    navigator.vibrate([50, 100, 50]);
  }
}

// Calculate button
calculateBtn.addEventListener('click', () => {
  const n1 = name1.value;
  const n2 = name2.value;
  
  if (!n1.trim() || !n2.trim()) {
    showToast('Please enter both names! 💌');
    return;
  }
  
  const lovePercent = calculateLove(n1, n2);
  animateGauge(lovePercent);
  showMessage(lovePercent, n1, n2);
});

// Surprise button
surpriseBtn.addEventListener('click', () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * namePairs.length);
  } while (randomIndex === lastPair && namePairs.length > 1);
  
  lastPair = randomIndex;
  [name1.value, name2.value] = namePairs[randomIndex];
  
  setTimeout(() => calculateBtn.click(), 100);
});

// Reset button
resetBtn.addEventListener('click', () => {
  name1.value = '';
  name2.value = '';
  updateGauge(0);
  headline.textContent = 'Ready to discover?';
  subline.textContent = 'Enter two names and let the magic happen ✨';
  badges.innerHTML = '';
  percentage.classList.remove('high');
});

// Share button
shareBtn.addEventListener('click', () => {
  const n1 = name1.value || 'Someone';
  const n2 = name2.value || 'Someone';
  const percent = percentage.textContent;
  const shareText = `💖 ${n1} & ${n2} are ${percent} compatible on LoveLab! ✨`;
  
  // Try modern share API first (mobile)
  if (navigator.share) {
    navigator.share({
      title: 'LoveLab Result',
      text: shareText
    }).catch(() => {
      // Fallback to clipboard
      copyToClipboard(shareText);
    });
  } else {
    // Desktop fallback
    copyToClipboard(shareText);
  }
});

// Copy to clipboard helper
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard! 💌');
  }).catch(() => {
    showToast('Unable to copy 😢');
  });
}

// Show toast notification
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// Allow Enter key to calculate
name1.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    name2.focus();
  }
});

name2.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    calculateBtn.click();
  }
});

// Prevent zoom on double-tap for iOS (better mobile UX)
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, false);