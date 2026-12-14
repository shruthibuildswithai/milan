# Milan — Page Flow PRD (MVP)

_Received from Shruthi on 14 Dec 2026 (in two messages). This is the source of truth for page flows; where it differs from plan v3, this wins._

## 1. Project Overview
Milan is a mobile-first mix-and-match wardrobe app. Users create an AI avatar from a full-body photo, put the clothes they own into a digital wardrobe, and see outfits on their avatar. The main feature is **"Try it with my wardrobe"**: a user pastes a product link from Myntra, Ajio or any other shopping site, and Milan shows that item on their avatar, styled with pieces they already own, before they buy.

**Target users:** Women aged about 20–35 in India who shop online often, own more than they wear, and hesitate before buying because they can't picture an item with their own clothes or on their own body.

**Business objectives:** Reduce regret purchases, increase confidence before buying, and later bring in partner brands (Phase 2). Ethnic wear is also Phase 2.

**Success metrics:** The share of previews that lead to a tap on "Buy" (preview-to-purchase conversion), the share of users who finish making an avatar, the number of wardrobe pieces each user adds in their first week, and how many looks they save.

## 2. User Types and Permissions
**Free Shopper**
- One avatar, either from a photo or built from body options.
- Unlimited wardrobe pieces and saved looks.
- **3 pasted-link previews per week** (assumed limit; adjust later).
- Results show up to 2 looks per pasted item.

**Premium Shopper**
- Everything in Free, plus unlimited link previews and all looks per item (3–4).
- Can retake or regenerate the avatar at any time.
- Gets a "Why it works" note on every result.

**Authentication:** Email, Google or phone OTP. All pages except Welcome and Sign up need a login.

**Photo privacy:**
- A consent screen appears before the body photo is uploaded.
- The photo is used only to make the avatar.
- Profile has a "Delete my photo and avatar" option.

**Demo mode (MVP build only):** A persona switcher in Profile loads one of three demo users. It's hidden behind a "Demo" toggle.

Partner brands are out of scope for the MVP.

## 3. Navigation and Information Architecture
**Primary navigation:** A bottom bar with 4 tabs: `Home · Wardrobe · Saved · Profile`

**Persistent elements:**
- **Paste-link bar:** fixed at the top of Home: "Paste a Myntra, Ajio or any product link".
- **"+" button:** on Home and Wardrobe, for adding clothes.

**Route hierarchy**
```
/welcome
/signup
/avatar/consent
/avatar/create          (photo upload)
/avatar/basic           (fallback: body options)
/home
/try/:previewId         (Try-it result page)
/wardrobe
/wardrobe/add           (batch upload + review grid)
/wardrobe/item/:itemId
/saved
/saved/:lookId
/profile
/profile/premium
/profile/demo           (persona switcher)
```

**Secondary navigation:**
- Category chips on Wardrobe: All, Tops, Bottoms, Dresses, Layers, Shoes, Accessories.
- Tabs on Saved: Looks · Tried items.

**Breadcrumbs:** None, since this is a mobile app. Pages below the top level show a back arrow on the left of the header.

**Search:** On Wardrobe only. Searches by name, colour, fabric and occasion, and filters as the user types.

**Mobile vs desktop:** The design is mobile only. On desktop the app shows in a centred column 390–430 px wide.

## 4. Core User Flows

**Flow 1: First-time onboarding**
Entry point: /welcome. Prerequisite: none.
1. Taps "Build my wardrobe" → goes to sign up.
2. Signs up → avatar consent screen.
3. Agrees and uploads a full-body photo, with tips shown → "Creating your avatar…" loading screen (about 10–20 s).
4. Avatar is ready → avatar preview with Retake and Looks good buttons.
5. Taps Looks good → Home, with the avatar in starter basics (white tee, blue jeans, white sneakers).
- **Success:** The user lands on Home with an avatar.
- **Errors:** Photo is not full-body, too dark, or shows several people → inline message with tips and Retake. Avatar generation fails → Retry, or Make a basic avatar.
- **Alternative path:** At step 3 the user taps "I'd rather not upload a photo" → /avatar/basic (body shape, height, skin tone) → Home.

**Flow 2: Try it with my wardrobe (main feature)**
Entry point: the paste-link bar on Home. Prerequisite: an avatar exists.
1. Pastes a link → a bottom sheet shows "Reading product…".
2. Details are pulled in → the sheet shows image, name, price, site and category; the user can edit any field.
3. Taps "Try it on me" → loading screen "Styling it with your wardrobe…".
4. Result → /try/:id shows the avatar wearing the item and a carousel of looks.
5. Taps Buy on [site] → opens the product link in the browser, and the tap is logged as a conversion. Or taps Save look → added to Saved.
- **Success:** The look is saved or the user goes to the shopping site.
- **Errors:**
  - Link can't be read → "We couldn't read this link. Add the details yourself" with Enter manually.
  - Unsupported category, such as ethnic wear → "Coming soon" message.
  - Free limit reached → upgrade sheet.
- **Alternative path:** If the wardrobe has fewer than 3 pieces, looks use starter basics and a prompt says "Add your clothes for personal looks".

**Flow 3: First wardrobe upload (batch)**
Entry point: a drawer prompt on Home or the "+" button (the first time). Prerequisite: none.
1. Taps "Add your wardrobe in one go" → gallery picker allowing several photos.
2. Selects up to 30 photos → processing screen with a progress count ("12 of 20").
3. Review grid → each cut-out item shows tag chips that can be edited, plus an Exclude toggle.
4. Taps Add all → items go into the Wardrobe and the Home drawers.
- **Success:** Toast "18 pieces added", then back to Home with the avatar wearing a new outfit made from the user's own clothes.
- **Errors:** Several items in one photo → the user picks which ones to keep. No item detected → the photo is marked "Skipped".

**Flow 4: Quick add (returning users)**
"+" → camera → snap one piece → bottom sheet with the cut-out and editable tags → Save → toast. Gallery is available as an alternative.

**Flow 5: Mix and match on Home**
The user swipes up a drawer (Tops, Bottoms, Layers, Shoes) → scrolls through items horizontally → taps one → the avatar updates → taps Save look, names it and picks an occasion → it's added to Saved.

## 5. Detailed Page Specifications

**Page: Welcome** · /welcome · public
Purpose: Introduce the brand and start sign-up.
```
[ मिlan logo ]
[ tagline (italic) ]
[ Build my wardrobe ] ← primary
[ I have an account ]
```
- Actions: Build my wardrobe → /signup. I have an account → login.
- States: none.

**Page: Avatar creation** · /avatar/consent → /avatar/create · logged-in users
Purpose: Get consent and a usable full-body photo.
```
[← ] Create your avatar
[ example silhouette + 3 tips ]
[ Upload photo ] [ Take photo ]
[ I'd rather not upload a photo ]
```
- Data shown: photo tips (stand straight, fitted clothes, good light, plain background).
- States:
  - Loading: shimmer over a silhouette with "Creating your avatar…".
  - Error: inline message with tips and Retake.
  - Success: preview with Retake and Looks good.
- Edge cases: A body photo needs extra care, so the consent screen always appears first and the photo is never shown publicly.

**Page: Home (avatar)** · /home · logged-in users
Purpose: Show the avatar as the place to style outfits and paste links.
```
[ मिlan (+) ]
[ 🔗 Paste a product link ]
[ AVATAR (60%) ]
[ Today's look · Save look ]
[ Tops | Bottoms | Layers | Shoes ] ← drawer tabs
[ Home Wardrobe Saved Profile ]
```
- Data shown: the current outfit on the avatar, the outfit name, and drawer items (thumbnail and name).
- Actions:
  - Swipe up a drawer to choose a piece → the avatar updates.
  - Save look → a sheet to name the look and pick an occasion.
  - Paste a link → Flow 2.
  - "+" → add clothes.
- States:
  - Loading: skeleton avatar while it updates.
  - Empty drawer: "Add your first top" with an Add button.
  - Starter basics are labelled "Starter".
- Edge case: Tapping the same piece again removes it and puts the starter piece back.

**Page: Link preview sheet** (a bottom sheet over Home)
Purpose: Confirm the details pulled from the link.
- Data shown: image, name, price, site, category and colour, all editable.
- Actions: Try it on me → /try/:id. Cancel closes the sheet.
- States:
  - Reading: spinner.
  - Failed: Enter manually, which shows an upload-image field and a form.
  - Limit reached: upgrade prompt.

**Page: Try-it result** · /try/:previewId
Purpose: Help the user decide with confidence whether to buy.
```
[←] Try it with my wardrobe
[ AVATAR wearing item (65%) ]
[ ● ○ ○ ○ Look 1 of 4 · with your indigo jeans ]
[ img | Rose wrap top · ₹[PRICE] · Myntra ]
[ Why it works: … ]
[ Save look ] [ Buy on Myntra ↗ ]
```
- Data shown:
  - The item, the looks (the user's pieces in each), and "Pairs with N pieces you own".
  - The "Why it works" note (Premium; Free users see a locked teaser).
- Actions: swipe between looks, Save look, Save all, Buy (opens the external link), or tap one of the user's pieces → item detail.
- States:
  - Loading: "Styling it with your wardrobe…" over a skeleton.
  - Zero pairings: "This one is a solo star. It doesn't match your current pieces yet." with a Save to wishlist button.
- Edge case: If the product link has expired, the Buy button is disabled with "Check price on site".

**Page: Wardrobe** · /wardrobe
Purpose: Browse and manage the clothes the user owns.
```
[ My wardrobe · 24 pieces (+) ]
[ 🔍 Search colour, fabric… ]
[ All Tops Bottoms Layers Shoes ]
[ ▢ ▢ ]
[ ▢ ▢ ] 2-column grid
```
- Data shown: image, name, category and how many times it's been worn.
- Actions: tap → item detail. "+" → batch upload (first time) or quick add (after that). Long-press → delete.
- Filtering and sorting: category chips; sort by Recently added, Most worn or Least worn; search.
- Empty: "Your wardrobe is waiting. Add your first pieces" with an **Add your wardrobe** button.

**Page: Batch review** · /wardrobe/add
Purpose: Check and fix the AI's tags before saving.
- Layout: a 2-column grid of cut-out items, with tag chips under each and an Exclude toggle. The Add all button stays fixed at the bottom.
- States:
  - Processing: progress count.
  - Some photos failed: a "3 skipped" banner.
  - Success: toast, then back to Home.

**Page: Item detail** · /wardrobe/item/:itemId
- Data shown: a large image, tags (editable inline), times worn, "Used in N looks", and a row of suggested pairings.
- Actions: Edit tags, Style this on avatar (→ Home with the item applied), Mark as worn today (+1 to the count), Delete (asks for confirmation).

**Page: Saved** · /saved
- Tabs: Looks (a grid of avatar thumbnails with the look name and occasion) · Tried items (pasted products with their price and site).
- Actions: open a look → /saved/:lookId (full avatar view, Wear it today, Delete).
- Empty: "No looks saved yet. Style your first outfit" with **Go to Home**.

**Page: Profile** · /profile
- Shows the avatar (with Retake), the user's tier and how many previews are left this week (Free), Upgrade, style preferences, Delete my photo and avatar, Log out, and a Demo toggle that opens the persona switcher.

## 6. Mock Data Strategy
**Files:** `personas.json`, `wardrobeItems.json`, `looks.json`, `productPreviews.json`, `starterBasics.json`

**Three personas** (placeholders; replace with the capstone personas):
- **Ananya**, 27, a professional in Bengaluru. Styles office-to-evening outfits. Premium.
- **Riya**, 21, a college student. Buys trends on a budget. Free, with 1 preview left this week.
- **Meera**, 33, returning to work. Building a capsule wardrobe. Free.

**Per persona:**
- About 20 wardrobe items: 6 tops, 5 bottoms, 2 dresses, 3 layers, 3 pairs of shoes, 1 accessory. Fields: id, name, category, colour, fabric, occasion[], timesWorn, imageUrl.
- 5 saved looks, each listing its itemIds.
- 4 product previews: 2 that work, 1 failed link, and 1 that pairs with nothing.

**Relationships:** looks.itemIds → wardrobeItems. previews.looks[].itemIds → wardrobeItems.

**Mock service functions:**
- `parseProductLink(url)`: returns success or failure after a 1.5 s delay.
- `generateAvatar(photo)`: takes 3 s.
- `getLooksForItem(previewId)`
- `batchTagItems(photos)`

**Approach:** Hand-written JSON (no faker) so the data stays realistic and consistent with each persona.

## 7. Interaction Patterns and Micro-interactions
- **Bottom sheets** for link preview, quick add, save look and upgrade.
- **Full pages** for the Try-it result, batch review and item detail.
- **Inline tag chips** that are edited in place.
- **Animation** when the avatar changes outfit: a 300 ms crossfade.
- **Toasts** for saving, adding and deleting.
- **Confirmation dialogs** only before deleting an item, a look, or the photo and avatar.
- **Haptic tick** when the user swipes to a new look in the carousel.

## 8. Edge Cases and Error Handling
**Loading:** Skeletons for grids and the avatar. Named progress messages for AI steps, because those take longer than 2 s.

**Empty states:** A soft illustration, one line of text and one button on every screen (Wardrobe, Saved, drawers, zero pairings).

**Validation:**
- A pasted link must be a valid URL.
- In the manual product form, name, price and image are required.
- In tag editing, category is required.

**Errors:** Plain-language messages with a fix, such as Retake, Enter manually or Retry. Error codes are never shown.

**Network:** An offline banner; the wardrobe and saved looks stay viewable from cache; pasting a link is turned off.

**Permissions:** If camera or gallery access is denied, show an explainer with an Open settings button.

**Tier limits:** Reaching the Free preview limit opens the upgrade sheet, showing the date the limit resets.

## 9. Performance and UX Considerations
- **Wardrobe grid:** infinite scroll after 30 items.
- **Images:** lazy-load drawer and grid images.
- **Optimistic updates** for saving a look, marking an item as worn and editing tags.
- **Caching:** the avatar image is cached on the device.

## 10. Implementation Checklist
### Welcome / Sign up
- [ ] Layout, auth, routing
### Avatar creation
- [ ] Consent, upload, loading, error, preview
- [ ] Basic-avatar fallback
### Home
- [ ] Avatar, drawers, paste bar, save look
- [ ] Starter basics, empty drawers
### Link preview sheet
- [ ] Parsing, edit fields, failed-link path, limit reached
### Try-it result
- [ ] Carousel, product card, Buy/Save
- [ ] Zero-pairing state, Premium lock
### Wardrobe
- [ ] Grid, chips, search, sort, empty state
### Batch review
- [ ] Multi-select upload, progress, review grid
### Item detail
- [ ] Inline tags, worn counter, delete
### Saved
- [ ] Tabs, look detail, empty state
### Profile
- [ ] Tier display, upgrade, photo deletion
- [ ] Demo persona switcher
