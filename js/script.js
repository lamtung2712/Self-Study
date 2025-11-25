// Dùng AI là chính

var goContactBtn = document.getElementById('goContact');

if (goContactBtn) {
  goContactBtn.onclick = function () {
    window.location.href = 'contact.html';
  };
}


var addArticleBtn = document.getElementById('addArticleBtn');
var articlesSection = document.getElementById('articles');
var articleCount = 1; 

if (addArticleBtn && articlesSection) {
  var firstArticle = document.getElementById('article-1');

  addArticleBtn.onclick = function () {
    articleCount += 1;


    var newArticle = firstArticle.cloneNode(true);

    newArticle.id = 'article-' + articleCount;


    var heading = newArticle.querySelector('h1');
    heading.textContent = 'New Article ' + articleCount;


    var ps = newArticle.querySelectorAll('p');
    if (ps.length >= 2) {
      ps[0].textContent =
        'This is a new article with some placeholder text.';
      ps[1].textContent =
        'More content for the new article.';
    }


    articlesSection.appendChild(newArticle);
  };
}


var backBtn = document.getElementById('backBtn');

if (backBtn) {
  backBtn.onclick = function () {
    window.location.href = 'index.html';
  };
}


var contactForm = document.getElementById('contactForm');
var formError = document.getElementById('formError');


function isValidEmail(email) {
  var atPos = email.indexOf('@');
  var dotPos = email.lastIndexOf('.');


  if (atPos === -1 || dotPos === -1) {
    return false;
  }


  if (atPos === 0 || atPos === email.length - 1) {
    return false;
  }


  if (dotPos <= atPos + 1) {
    return false;
  }

  if (dotPos === email.length - 1) {
    return false;
  }

  return true;
}

if (contactForm) {
  contactForm.onsubmit = function (event) {
    event.preventDefault(); 

    var nameValue = document.getElementById('name').value.trim();
    var emailValue = document.getElementById('email').value.trim();
    var messageValue = document.getElementById('message').value.trim();


    if (!nameValue || !emailValue || !messageValue) {
      formError.textContent = 'Please fill in all fields.';
      return;
    }


    if (!isValidEmail(emailValue)) {
      formError.textContent = 'Please enter a valid email address.';
      return;
    }


    formError.textContent = '';
    alert('Form submitted successfully!');
    contactForm.reset();
  };
}
