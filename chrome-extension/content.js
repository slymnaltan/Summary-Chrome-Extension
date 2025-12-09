// Sayfa içeriğini topla
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageContent') {
    const content = extractPageContent();
    sendResponse({ content: content });
  }
  return true;
});

function extractPageContent() {
  // Sayfa başlığı
  const title = document.title;
  
  // Ana içerik alanlarını bul
  const mainContent = document.querySelector('main') || 
                      document.querySelector('article') || 
                      document.querySelector('.content') ||
                      document.querySelector('#content') ||
                      document.body;
  
  // Metin içeriğini al
  let text = '';
  
  // Paragrafları topla
  const paragraphs = mainContent.querySelectorAll('p');
  paragraphs.forEach(p => {
    const pText = p.innerText.trim();
    if (pText.length > 20) { // Çok kısa paragrafları atla
      text += pText + '\n\n';
    }
  });
  
  // Başlıkları topla
  const headings = mainContent.querySelectorAll('h1, h2, h3, h4, h5, h6');
  let headingsText = '';
  headings.forEach(h => {
    headingsText += h.innerText.trim() + '\n';
  });
  
  // Liste öğelerini topla
  const listItems = mainContent.querySelectorAll('li');
  let listsText = '';
  listItems.forEach(li => {
    const liText = li.innerText.trim();
    if (liText.length > 10) {
      listsText += '• ' + liText + '\n';
    }
  });
  
  return {
    title: title,
    text: text,
    headings: headingsText,
    lists: listsText,
    fullText: text + '\n' + headingsText + '\n' + listsText
  };
}
