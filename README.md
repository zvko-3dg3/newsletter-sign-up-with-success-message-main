# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

---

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

---

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

---

### Screenshot

![Project screenshot](./screenshot.png)

---

### Links

- Solution URL: https://www.frontendmentor.io/solutions/responsive-newsletter-sign-up-page-using-htmlcssjs-TwAgD3b67u
- Live Site URL: https://zvko-3dg3.github.io/newsletter-sign-up-with-success-message-main/

---

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- Responsive design using media queries
- Vanilla JavaScript (DOM manipulation and form validation)

---

### What I learned

This project gave me more experience with JavaScript form validation and responsive layouts.

Some of the concepts I practiced include:

- Validating user input before submitting a form
- Using regular expressions to verify email addresses
- Manipulating the DOM to display error and success messages
- Switching between different layouts depending on the application state
- Improving responsive design using media queries

Example of the email validation logic:

```js
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email.value)) {
  email.classList.add("error");
}
```

---

### Continued development

For future projects, I would like to continue improving:

- JavaScript architecture and code organization
- Accessibility (ARIA attributes and keyboard navigation)
- Mobile-first development practices

---

### Useful resources

- MDN Web Docs – Form Validation  
  https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation

- MDN Web Docs – Regular Expressions  
  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions

These resources helped me better understand client-side validation and responsive layouts.

---

### AI Collaboration

I used ChatGPT throughout this project as a learning assistant rather than a code generator.

It helped me:

- Debug HTML, CSS and JavaScript issues
- Understand responsive layout problems
- Learn better CSS positioning techniques
- Improve JavaScript logic for form validation
- Helped for creating a README.md file faster

Using AI allowed me to solve problems more efficiently while still understanding the underlying concepts.

---

## Author

- Frontend Mentor - https://www.frontendmentor.io/profile/zvko-3dg3
- GitHub - https://github.com/zvko-3dg3