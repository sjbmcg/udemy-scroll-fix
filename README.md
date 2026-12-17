# udemy-scroll-fix

## The problem

I was trying to scroll through the lecture list on Udemy using the arrow keys. Even with my cursor over the sidebar, Safari kept scrolling the whole page.

https://github.com/user-attachments/assets/e85c85c5-d589-4a4a-ba28-ee1f040ab614

## The fix

I wrote a small script that scrolls the lecture list 100 pixels at a time when you press ↑ or ↓ with the cursor over the sidebar. Move the cursor away and the arrow keys work as usual.

https://github.com/user-attachments/assets/8379f9ac-b557-42f8-82a4-81a37b0a9b57

## How to use it on Mac

1. Open a Udemy course in Safari and make sure the Course content sidebar is open.
2. Go to Safari → Settings → Advanced and enable Show features for web developers.
3. Press Option + Command + C to open the JavaScript console.
4. Copy the code from [fix.js](./fix.js), paste it into the console and press Return.
5. Close the console, hover over the lecture list and try ↑ or ↓.

Refreshing the page clears the fix. Repeat steps 3–5 to turn it back on.

## What I tested

I tried this in Safari on my Mac. I haven't tested Chrome or Firefox yet, and I don't use Windows lol.
