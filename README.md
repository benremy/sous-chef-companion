# Gambit Companion Web App - MVP Concept

## The Core Question
*"As a user with an AI cooking assistant watching my stove, what would actually help me?"*

## Happy Path Solution

### 1. **Recipe Library & History**
**The Problem:** You just made the perfect steak last Tuesday but can't remember the exact timing Gambit told you.

**The Solution:**
- Auto-saved cooking sessions with timestamps, ingredients, and Gambit's guidance
- Searchable history: "Show me all my pasta dishes" or "Find that chicken recipe from March"
- Success ratings: Did it turn out well? 5-star your wins, note what to adjust
- Quick replay: "Cook this again" button loads the same settings/guidance

**Why it matters:** Your cooking assistant should have a memory so you don't have to.

---

### 2. **Live Cooking Dashboard**
**The Problem:** You're in the living room, Gambit says "check your pan," but you can't see what's happening.

**The Solution:**
- Real-time thermal + RGB feed streamed to your phone/laptop
- Current temp, timer countdown, next step preview
- Remote notifications: "Your water is boiling" even if you stepped away
- Multi-burner view if cooking multiple things

**Why it matters:** Kitchen awareness from anywhere in the house.

---

### 3. **Cooking Stats & Insights**
**The Problem:** Am I actually getting better at cooking?

**The Solution:**
- Weekly/monthly cooking frequency
- Most cooked dishes (turns out you make pasta every Thursday)
- Skill progression: "You've improved your steak timing by 40% this month"
- Ingredient usage patterns: "You use garlic in 80% of your meals"
- Time saved vs. traditional cooking (Gambit prevented 12 burnt dinners this month)

**Why it matters:** Gamification + proof of improvement = motivation to keep cooking.

---

### 4. **Social Layer (Optional AB Test)**
**The Problem:** Cooking can feel isolating, especially for beginners.

**The Solution:**
- Share your best dishes with friends/community
- "Cooked with Gambit" photo posts with thermal overlay screenshots
- Follow other Gambit users, see what they're making
- Challenge mode: "Can you cook this recipe faster than the average Gambit user?"
- Recipe recommendations based on what similar users enjoyed

**Why it matters:** Turns solo cooking into a community experience. Creates network effects.

---

### 5. **Smart Recipe Integration**
**The Problem:** You found a great recipe online but have to keep checking your phone while cooking.

**The Solution:**
- Import recipes from URLs (AllRecipes, NYT Cooking, etc.)
- Gambit adapts the recipe in real-time based on what it sees
- Ingredient substitution suggestions: "Out of butter? Use olive oil, I'll adjust heat"
- Portion scaling: "Cooking for 4 instead of 2? Here's the updated timing"

**Why it matters:** Bridges the gap between inspiration and execution.

---

### 6. **Preferences & Learning**
**The Problem:** Gambit needs to know how YOU like your food.

**The Solution:**
- Doneness preferences: Rare, medium, well-done saved per protein
- Dietary restrictions/preferences automatically applied
- Spice tolerance levels
- Cooking style: "I like crispy edges" vs. "I prefer softer textures"
- Equipment profiles: Gas vs. electric stove, cast iron vs. nonstainless

**Why it matters:** Personalization makes the AI actually useful, not generic.

---

## Tech Stack (Next.js)

```
/app
  /dashboard          # Live cooking view
  /history            # Past cooking sessions
  /stats              # Analytics & insights
  /social             # Community features (AB test)
  /recipes            # Saved & imported recipes
  /settings           # Preferences & device management

/components
  /ThermalViewer      # Real-time thermal camera feed
  /RecipeCard         # Reusable recipe display
  /CookingTimer       # Active session countdown
  /StatsChart         # Recharts for cooking analytics

/lib
  /supabase           # Backend (real-time subscriptions for live feed)
  /ai                 # OpenAI/Anthropic for recipe parsing & suggestions

/hooks
  /useLiveCooking     # WebSocket connection to Gambit device
  /useRecipeHistory   # Fetch past sessions
  /useCookingStats    # Analytics calculations
```

---

## AB Testing Opportunities

1. **Social vs. No Social:** Does community increase retention?
2. **Gamification:** Badges/achievements vs. simple stats
3. **Recipe Import:** Auto-import vs. manual entry
4. **Notification Style:** Gentle reminders vs. urgent alerts
5. **Pricing Tiers:** Free basic stats vs. premium analytics

---

## Key Metrics to Track

- **Engagement:** Daily active users, sessions per week
- **Retention:** Do people come back after first cook?
- **Feature Adoption:** Which features get used most?
- **Cooking Success Rate:** Before/after Gambit (self-reported)
- **Social Virality:** Shares, follows, community growth

---

## MVP Priority Order

1. ✅ **Recipe History** (Must-have: users need to reference past successes)
2. ✅ **Live Dashboard** (Must-have: core value prop of remote monitoring)
3. ✅ **Preferences** (Must-have: personalization is key)
4. 🟡 **Stats & Insights** (Nice-to-have: drives engagement but not critical day 1)
5. 🟡 **Recipe Import** (Nice-to-have: increases utility but can come later)
6. 🔴 **Social Layer** (AB test: high risk/high reward, validate demand first)

---

## Why This Works

- **Solves real pain points:** Memory, remote monitoring, skill tracking
- **Complements hardware:** Web app extends Gambit's value beyond the kitchen
- **Retention driver:** Stats and history give users reasons to keep using Gambit
- **Viral potential:** Social layer could turn Gambit into a cooking community, not just a tool
- **Data goldmine:** Usage patterns inform future hardware features

---

**Bottom line:** The companion app isn't just "nice to have" — it's the retention and engagement layer that turns Gambit from a one-time purchase into a daily habit.