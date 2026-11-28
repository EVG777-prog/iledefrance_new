const reviewsGrid = document.querySelector('.reviews-grid');

if (reviewsGrid) {
  reviews.forEach(({ name, review, avatar }) => {
    const card = document.createElement('article');
    card.className = 'review-card';

    const decoration = document.createElement('div');
    decoration.className = 'blob';
    const decorationImage = document.createElement('img');
    decorationImage.src = '../assets/pictures/reviews-graphic.svg';
    decorationImage.alt = 'Декоративна графіка відгуку';
    decoration.append(decorationImage);

    const text = document.createElement('p');
    text.className = 'review-text';
    text.textContent = review;

    const author = document.createElement('div');
    author.className = 'review-author';

    const avatarElement = document.createElement('span');
    avatarElement.className = 'review-avatar';
    avatarElement.style.backgroundImage = `url('${avatar}')`;

    const authorDetails = document.createElement('div');
    const authorName = document.createElement('h4');
    authorName.className = 'review-name';
    authorName.textContent = name;

    authorDetails.append(authorName);
    author.append(avatarElement, authorDetails);
    card.append(decoration, text, author);
    reviewsGrid.append(card);
  });
}
