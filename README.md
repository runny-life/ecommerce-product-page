# Frontend Mentor - E-commerce product page solution

This is a solution to
the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![Screenshot project ecommerce product page](./screenshot.png)

### Links

- Solution URL: [GitHub repository](https://github.com/runny-life/ecommerce-product-page)
- Live Site URL: [Live site](https://runny-life.github.io/ecommerce-product-page/)

## My process

### Built with

- Semantic HTML5 markup
- SCSS with CSS Modules
- Flexbox and CSS Grid
- Mobile-first workflow
- [React](https://react.dev/) (hooks, Context API, `useReducer`)
- [Vite](https://vite.dev/)
- Prettier, Husky and lint-staged for code style and pre-commit checks
- Conventional Commits for the git history
- Vitest and React Testing Library for unit and integration tests

### What I learned

(Write this in your own words, see the note below.)

### Continued development

- Persist the cart in `localStorage`
- Improve the colour contrast of the orange button and discount badge
- Trap focus and close on Escape in the mobile navigation
- Add automated tests for the cart reducer

### Useful resources

- [MDN: the `<dialog>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) - helped me
  build an accessible lightbox without extra libraries.
- [React docs: Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context) - the
  pattern behind the cart state.

### AI Collaboration

## Author

- Frontend Mentor - [@runny-life](https://www.frontendmentor.io/profile/runny-life)
- GitHub - [@runny-life](https://github.com/runny-life)
