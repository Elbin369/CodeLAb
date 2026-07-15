window.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const toolId = urlParams.get('tool');

  // Redirect to index page if tool is invalid or not in dataset
  if (!toolId || !detailsData[toolId]) {
    window.location.href = 'index.html';
    return;
  }

  const data = detailsData[toolId];

  // Dynamically set page title for SEO and browser tab naming
  document.title = `Universal Toolkit - ${data.name}`;

  // Populate content
  document.getElementById('tool-title').textContent = data.name;
  document.getElementById('tool-category').textContent = data.category;
  document.getElementById('tool-description').textContent = data.description;
  document.getElementById('tool-how-it-works').textContent = data.howItWorks;

  // Populate uses list
  const usesList = document.getElementById('tool-uses');
  usesList.innerHTML = '';
  data.uses.forEach(use => {
    const li = document.createElement('li');
    li.textContent = use;
    usesList.appendChild(li);
  });

  // Populate manual calculation box
  document.getElementById('tool-manual-method').textContent = data.manualMethod;
});
