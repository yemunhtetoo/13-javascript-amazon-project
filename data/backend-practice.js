const xhr = new XMLHttpRequest();//will generate new XMLHttpRequest object and assign it to the variable xhr. This object is used to make HTTP requests from JavaScript.

xhr.addEventListener('load', () => {
    console.log(xhr.response);
});

xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();