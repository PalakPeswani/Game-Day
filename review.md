### Code Review: Palak Peswani

Palak, you have a solid grasp of CSS responsiveness and DOM manipulation safety, which is a great foundation for frontend development. Your JavaScript in the dashboard is robust and handles UI updates correctly. However, your Currency Converter has a severe architectural flaw regarding how it handles asynchronous network requests, and you completely missed the backend Java module.

When we review these projects, hitting the full stack is critical. Let's break down the technical details.

#### 1. Currency Converter (Web Module)

**Status: Functional, but Architecturally Flawed (Promise Hell)**

* **The Double-Fetch Bug:** Look closely at your `btn.addEventListener('click', ...)` function. When the user clicks convert, you call `fetch(API_URL)`. Inside the `.then()` of that fetch, you immediately call *another* fetch to the pair endpoint. You are making two simultaneous network requests to the API every time the button is clicked, but you only ever use the data from the second one. This wastes bandwidth, slows down the app, and will exhaust your API rate limits twice as fast.
* **The Fix:** Remove the outer fetch entirely. Just grab the `from`, `to`, and `amount` values from the DOM and fire the single pair-conversion fetch directly.
* **Clean DOM Creation:** Inside your initial load function, creating both `opt1` and `opt2` in the same `forEach` loop is a very clean, DRY (Don't Repeat Yourself) way to populate the UI.

#### 2. Student Ranking Dashboard (Web Module)

**Status: Excellent Logic & Responsive UI**

* **Safe DOM Wiping:** You cleared your table rows using a backward `for` loop: `for (let i = table.rows.length - 1; i >= 1; i--) { table.deleteRow(i) }`. This is fantastic. Many developers try to loop forward and run into index-shifting bugs because the array size changes as items are deleted. Looping backward is exactly how you safely tear down a DOM structure while preserving the headers at index 0.
* **CSS Media Queries:** You took the time to write specific `@media` queries for mobile, tablet, and desktop breakpoints. This ensures your dashboard holds up on any device, which is a major scoring point for the Web module's "Responsiveness" criteria.
* **Data Persistence:** I noticed you commented out `localStorage.setItem(name,score)`. It looks like you attempted to add data persistence but didn't finish it. Next time, push through on that. It elevates a basic script to a stateful application.

#### 3. Weather Analysis Engine (Java Module)

**Status: Missing**

* **No Submission:** You did not provide a Java file.
* The backend data parsing and object-oriented validation accounts for 40% of the overall evaluation criteria. Skipping this entirely leaves a huge hole in the submission. The logic you showed in your JavaScript array filtering proves you have the algorithmic mindset to handle the Java task—you just need to apply it to the Java `Scanner` and OOP structures.

---

**Next Steps for Palak:**
Your immediate priority is refactoring that click listener in the Currency Converter to remove the redundant nested fetch call. On the Dashboard, uncomment that local storage code and try to get the data to persist across page reloads. Most importantly, you need to set up your Java environment and start building the backend logic. We can only evaluate the code you actually submit.