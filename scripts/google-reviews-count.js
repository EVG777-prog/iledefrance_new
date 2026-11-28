document.addEventListener('DOMContentLoaded', async () => {
  const count = await getCountGoogleReviews();
  if (!Number.isFinite(count)) return;

  const countLabel = `${count} відгуків`;
  document
    .querySelectorAll('.badge-pill .count, .google-badge .count')
    .forEach((element) => {
      element.textContent = countLabel;
    });

  document
    .querySelectorAll('.badge-pill, .google-badge')
    .forEach((badge) => {
      badge.setAttribute('aria-label', `${countLabel} в Google`);
    });
});
