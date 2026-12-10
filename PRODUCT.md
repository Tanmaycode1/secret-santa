# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript, Tailwind) deployed on Vercel. Room data lives in Upstash Redis added through the Vercel Marketplace and is read and written only through small server routes in the same app. No separate backend service and no user accounts.

## Users

Groups of friends, family or colleagues running a Secret Santa together. One person hosts; the rest join from their own phones through a shared link. Most open it from a group chat, on mobile, with no patience for sign-up steps. They come back on Christmas Day to open gifts together.

## Product Purpose

A complete virtual Secret Santa: create a room, gather friends, draw names at random, send real gifts to real addresses, and on Christmas Day reveal who gave what, one person at a time. Success is a group finishing the whole ritual without anyone needing instructions.

## Positioning

The whole ritual in one link, including the Christmas Day reveal where each person opens their gift on screen and only then learns who their Santa was. No accounts, no app install.

## Operating Context

1. The host creates a room by entering their name, address and phone number, and sets a gift budget and a reveal date.
2. The host shares the room link. Friends join by entering the same three details.
3. The host presses the launch button. Everyone is assigned one other member completely at random; nobody draws themselves.
4. Each person privately sees who they are gifting, with that person's address and phone number, and sends a real gift.
5. On or after the reveal date the host starts the reveal. Names come up one by one. The named person opens their gift on screen, and once it is open the site reveals who gave it.

Everyone watches the reveal at the same time from their own device.

## Capabilities and Constraints

- Name, address and phone number are required to create or join a room.
- A person's address and phone number are shown only to the member assigned to gift them, never to the rest of the room.
- Assignments are secret until the reveal; each giver is revealed only after their recipient opens the gift.
- The host alone can launch the draw and start the reveal.
- The reveal is locked until the date the host picked.
- The gift budget is visible to everyone in the room.
- Joining closes once the draw has been launched.
- A returning member is recognised by the browser they joined from, and opening the site again in that browser goes straight to their room. On another browser, the phone number they joined with gets them back in. There is no password and no code by SMS, so anyone who has the room link and knows a member's number can open that member's view.
- A draw needs at least three members.
- Undecided: whether members can leave or be removed before the draw, and how long rooms are kept after Christmas.

## Brand Commitments

- Name: Secret Santa.
- Binding from the user: very Christmassy, fun, richly animated, very simple to use.
- Copy must be plain and human. No filler or generic marketing text.

## Evidence on Hand

None. There are no testimonials, user counts, press or partner logos, and none may be invented.

## Product Principles

1. One obvious next step on every screen.
2. Privacy is part of the gift: addresses go only to the Santa who needs them, and the secret holds until the gift is open.
3. The reveal is the main event; everything before it builds toward that moment.
4. Phone first, because the link arrives in a group chat.
5. Say it in a few plain words.

## Accessibility & Inclusion

Animation must respect the reduced-motion setting, and every step must be completable without it.
