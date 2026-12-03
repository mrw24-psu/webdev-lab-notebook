## Code Review Exercise

### Issue #1: Cat facts Javascript loader is broken

On first page load, the fetch cat facts function creates a loader gif element, then sets it to `display: none` after the data loads. This hides the element from the `querySelector`, making it error out when the user clicks the "Load New Cats Facts" button. Additionally, because the loader element is created on every load, but never deleted, loader elements would pile up on the page if the display bug was fixed without also deleting the loader element.

Fix:
The loader could instead be created in the HTML, and dynamically hidden/shown when the function is called and then adds data to the document.

HTML:

```html
<section id="CatFacts" class="content-container">
  <h2>Cat Facts</h2>
  <img
    class="loader"
    src="../../images/loader.gif"
    alt="loader gif while the data loads"
    width="60"
    height="60"
    hidden
  />
  <ul id="cat-facts-list" aria-live="polite"></ul>
  <p class="cat-facts-error" role="alert" hidden>
    Couldn't load cat facts. Please try again.
  </p>
  <button type="button" class="reload-cat-facts">Load New Cats Facts</button>
</section>
```

Javascript:

```js
const catFactsList = document.getElementById("cat-facts-list");
const loader = document.querySelector(".loader");
const errorMessage = document.querySelector(".cat-facts-error");
const reloadButton = document.querySelector(".reload-cat-facts");

const fetchCatFacts = async function () {
  catFactsList.replaceChildren();
  errorMessage.hidden = true;
  loader.hidden = false;

  try {
    const response = await fetch("https://catfact.ninja/facts?limit=10");
    const { data } = await response.json();

    for (const { fact } of data) {
      const item = document.createElement("li"); // also, switch from p to li
      item.textContent = fact;
      catFactsList.append(item);
    }
  } catch (error) {
    console.error("Error fetching cat facts:", error);
    errorMessage.hidden = false;
  } finally {
    loader.hidden = true;
  }
};

fetchCatFacts();
reloadButton.addEventListener("click", fetchCatFacts);
```

### Issue #2: Form fields aren't labelled correctly

The current form labels use `<span class="form-label">someLabel</span>` instead of `<label for="...>`, and the checkbox group is a `<div class="form-fieldset">`, rather than an actual fieldset element. Additionally, the checkbox names are breed1 through breed6, and breed, which makes submitted data harder to process.

Fix:
This HTML layout, along with the name, username, and phone number inputs.

```html
<p class="label-input-group form-element-container">
  <label class="form-label" for="email">Email</label>
  <input class="form-input-box" type="email" id="email" name="email" required />
</p>

<fieldset class="form-fieldset form-element-container">
  <legend class="form-label">What breeds would you like to learn?</legend>
  <div>
    <input type="checkbox" id="siamese" name="breeds" value="siamese" />
    <label for="siamese">Siamese Cat</label>
  </div>
  ...
</fieldset>
```

### Issue #3: Bad heading structure/landmarks

The page has several `<h1>`s, and jumps to `<h3>` in the popups. There is no `<main>` element, and every section is just a `<div>`.

Fix:
Keep one `<h1>` (the page title), and move every section title to `<h2>`, then `<h3>`/`<h4>` below that. The content should be wrapped in `<main>`, and all `<div>` blocks with an id should move to a `<section>`.

### Issue #4: The form can't be submitted

The form's submit and reset buttons currently sit outside of the form element, and therefore do nothing.

Fix:
Move the buttons inside the form, and give it a place to send the form data to.

```html
<form
  id="RequestInfo"
  class="content-container form"
  action="/somewhere"
  method="post"
>
  ...
  <div class="space-evenly-distributed-row-container form-buttons-container">
    <button class="form-button" type="submit">Submit</button>
    <button class="form-button" type="reset">Reset</button>
  </div>
</form>
```
