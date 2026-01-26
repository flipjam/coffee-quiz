# Coffee Personality Quiz - Requirements

## Overview
A personality quiz for Basecamp Coffee that matches users with their ideal coffee based on lifestyle preferences.

## Personality → Coffee Pairings

### 1. Bold Adventurer
**Coffee:** Double Espresso
**Tagline:** "You live for intensity"
**Description:** You're fearless, energetic, and always ready for the next challenge.

### 2. Night Owl
**Coffee:** Red Eye (coffee + espresso shot)
**Tagline:** "Sleep is optional"
**Description:** You come alive after dark and need serious fuel to power through.

### 3. Indulgent Treat
**Coffee:** Mocha with Whip
**Tagline:** "Coffee is dessert"
**Description:** You believe in treating yourself and savoring life's sweet moments.

### 4. Zen Minimalist
**Coffee:** Black Coffee, Single Origin
**Tagline:** "Simple. Clean. Perfect."
**Description:** You appreciate simplicity, quality, and finding peace in the essentials.

## Result Display
**Style:** Single recommendation
Show the user their top personality match with the corresponding coffee recommendation.

## Visual Style
**Theme:** Warm & Cozy (Style #4)
- Warm earth tones (browns, beiges, cream)
- Soft gradients
- Rounded corners
- Inviting, comfortable feel
- Serif fonts for headings (Georgia)
- Cozy coffee shop aesthetic

**Color Palette:**
- Background: Gradient from #D4A574 to #8B6F47
- Card: Gradient from #FFF8E7 to #F5E6D3
- Text: #5D4E37 (dark brown)
- Accents: #8B6F47

## Visual Elements
- **Images:** Skip for now (can add later)
- **Icons:** Yes - include emoji icons next to each answer option

## Quiz Questions

### Question 1: How do you start your morning?
- ☀️ Jump out of bed ready to conquer the day → Bold Adventurer
- 🌙 What morning? I'm a night person → Night Owl
- 🛏️ Slow, cozy wake-up with extra pillows → Indulgent Treat
- 🧘 Peaceful meditation and stillness → Zen Minimalist

### Question 2: Your ideal weekend activity?
- 🏔️ Hiking, rock climbing, something outdoorsy → Bold Adventurer
- 🎮 Gaming marathon until 4am → Night Owl
- 🍰 Brunch, spa day, treating yourself → Indulgent Treat
- 📖 Quiet reading in a calm space → Zen Minimalist

### Question 3: How do you handle stress?
- 💪 Power through with pure determination → Bold Adventurer
- 🌃 Procrastinate until the last minute, then panic-work → Night Owl
- 🛁 Self-care and comfort foods → Indulgent Treat
- 🕊️ Deep breaths and finding inner peace → Zen Minimalist

### Question 4: Your travel style?
- 🗺️ Backpacking, adventure sports, off the beaten path → Bold Adventurer
- 🌆 Cities that never sleep, nightlife exploration → Night Owl
- 🏖️ Luxury resorts with all-inclusive pampering → Indulgent Treat
- ⛩️ Quiet retreats, nature, digital detox → Zen Minimalist

### Question 5: Your social preference?
- 🎯 Leading the group, making things happen → Bold Adventurer
- 🎭 Late-night hangouts, after-hours crew → Night Owl
- 🍷 Intimate dinners with close friends → Indulgent Treat
- 🌱 One-on-one deep conversations → Zen Minimalist

### Question 6: Pick a superpower:
- ⚡ Super strength and fearlessness → Bold Adventurer
- 🌑 Never need sleep → Night Owl
- ✨ Everything you touch turns luxurious → Indulgent Treat
- 🧘 Perfect inner calm, nothing bothers you → Zen Minimalist

## Quiz Logic
1. User sees welcome screen
2. User answers 6 questions, one at a time
3. Each answer maps to one personality type
4. After all questions, tally which personality got the most selections
5. Show result page with:
   - Personality type name
   - Coffee recommendation
   - Tagline
   - Brief description
   - Call-to-action to visit Basecamp Coffee

## Technical Notes
- Built with React + Vite
- Mobile-responsive design
- Smooth transitions between questions
- Progress indicator showing question number
- Ability to restart quiz from results page
