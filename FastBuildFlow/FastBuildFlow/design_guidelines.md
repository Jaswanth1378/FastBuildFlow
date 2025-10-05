# AI Voice Assistant - Design Guidelines

## Design Approach
**System Selected:** Hybrid approach combining Linear's minimal aesthetics with Material Design's interaction patterns, optimized for productivity and real-time communication.

**Justification:** This is a utility-focused application requiring efficiency, clarity, and consistent interaction patterns. The design prioritizes information hierarchy, real-time feedback, and accessibility for extended use sessions.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background Primary: `220 15% 12%` (deep charcoal)
- Background Secondary: `220 15% 16%` (sidebar, elevated surfaces)
- Background Tertiary: `220 10% 20%` (hover states, cards)
- Text Primary: `220 10% 95%` (high contrast)
- Text Secondary: `220 8% 70%` (muted text, timestamps)
- Text Tertiary: `220 6% 50%` (placeholder, disabled)
- Brand Primary: `217 91% 60%` (vibrant blue for CTAs, active states)
- Brand Hover: `217 91% 55%` (darker blue on interaction)
- Success: `142 76% 36%` (voice active indicator)
- Error: `0 84% 60%` (errors, warnings)
- Border: `220 10% 25%` (subtle divisions)

**Light Mode:**
- Background Primary: `0 0% 100%` (pure white)
- Background Secondary: `220 15% 97%` (sidebar)
- Background Tertiary: `220 10% 95%` (message bubbles)
- Text Primary: `220 15% 15%`
- Text Secondary: `220 10% 45%`
- Border: `220 10% 90%`

### B. Typography

**Font System:**
- Primary: Inter (via Google Fonts)
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy:**
- Heading Large: 24px / 600 weight / -0.02em tracking
- Heading Medium: 18px / 600 weight / -0.01em tracking
- Body Large: 15px / 400 weight / normal
- Body Regular: 14px / 400 weight / normal
- Body Small: 13px / 400 weight / normal
- Caption: 12px / 500 weight / 0.01em tracking (timestamps, labels)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 3, 4, 6, 8, 12, 16, 20 for consistent rhythm.

**Grid Structure:**
- Sidebar: Fixed 280px width
- Main Content: flex-1 with max-width constraint
- Chat Messages: max-w-4xl centered
- Input Area: Full width, sticky bottom

**Vertical Rhythm:**
- Section Padding: p-6 (sidebar items), p-8 (main content)
- Message Spacing: space-y-4
- Component Spacing: space-y-6 between major sections

### D. Component Library

**1. Sidebar Navigation**
- Dark elevated surface (background-secondary)
- Fixed left position, full height
- Header with "New Conversation" button (brand primary, full width)
- Scrollable conversation list with hover states
- Bottom settings button with icon
- Delete icons appear on hover (text-tertiary → error on hover)

**2. Conversation List Items**
- Padding: p-3
- Active state: background-tertiary with left border (brand-primary, 3px)
- Hover state: background-tertiary
- Title: truncate with ellipsis, body-regular
- Timestamp: caption size, text-secondary

**3. Chat Interface**
- Full height minus input area
- Auto-scroll to bottom
- Messages alternate alignment (user right-aligned prep, assistant left-aligned)
- Message bubbles: p-4, rounded-2xl
- User messages: background-tertiary
- Assistant messages: background-primary with subtle border
- Avatars: 32px circle with initial letter

**4. Chat Input Bar**
- Sticky bottom, full width
- Background: background-secondary with border-top
- Padding: p-4
- Textarea: auto-resize (min-height: 56px, max-height: 200px)
- Button row: absolute right position inside textarea container
- Microphone button: circular, 40px, brand-primary when active
- Send button: circular, 40px, brand-primary
- Volume button: circular, 40px, conditional visibility

**5. Voice Indicators**
- Recording: Red pulse animation (animate-pulse), 8px dot next to mic icon
- Speaking: Blue animated waveform or volume icon color shift
- Disabled states: opacity-50, cursor-not-allowed

**6. Settings Modal**
- Centered overlay: max-w-md
- Background: background-secondary
- Rounded: rounded-xl
- Padding: p-6
- Toggle switches: 48px wide, 24px tall, smooth transition
- Active toggle: brand-primary background
- Section dividers: border-border, space-y-6

**7. Welcome State**
- Centered content: max-w-2xl
- Large heading with gradient text effect (brand colors)
- Capability cards: grid-cols-2, gap-4
- Each card: p-4, background-tertiary, rounded-lg
- Icons: 24px, brand-primary

**8. Loading States**
- Spinner: 20px, brand-primary, animate-spin
- "Thinking..." text: text-secondary, caption size
- Centered in message area

**9. Error Banners**
- Background: error with 10% opacity
- Border: error color, 1px
- Padding: p-3, rounded-lg
- Text: error color, body-small
- Icon: AlertCircle, 16px

### E. Animations

**Purposeful Motion Only:**
- Toggle switches: transition-all duration-200
- Button hover: transform scale-105, duration-150
- Modal entrance: fade-in + scale-95 to scale-100, duration-200
- Recording pulse: animate-pulse (red indicator)
- Auto-scroll: smooth scroll behavior
- Message appearance: fade-in from opacity-0, duration-300

**No Animations On:**
- Text changes
- Layout shifts
- Voice output visualization (keep static icon)

## Interaction Patterns

**Voice Controls:**
- Single tap microphone: start recording (immediate feedback)
- Tap again: stop and transcribe
- Visual states: idle (gray) → recording (red pulse) → processing (blue)
- Volume control: toggle to stop speech, no animation

**Conversation Management:**
- New button always visible at top
- Current conversation highlighted
- Delete requires hover + click (prevent accidents)
- Confirmation dialog for destructive actions

**Keyboard Shortcuts:**
- Enter: send message
- Shift + Enter: new line
- Esc: close modal, stop recording

## Accessibility

- Minimum contrast ratio: 4.5:1 for text
- Focus rings: 2px brand-primary with offset
- Touch targets: minimum 44x44px
- Screen reader labels on all icon buttons
- ARIA live regions for voice status updates
- Skip to main content link

## Responsive Behavior

**Desktop (default):** Full sidebar + chat layout
**Tablet (< 1024px):** Collapsible sidebar with overlay
**Mobile (< 768px):** Hidden sidebar, hamburger menu, full-width chat

This design creates a professional, high-performance voice assistant interface optimized for extended productivity sessions with clear visual hierarchy and minimal cognitive load.