// Background script - eklenti yüklendiğinde
chrome.runtime.onInstalled.addListener(() => {
  console.log('Sayfa Özet Asistanı yüklendi');
});

// Tab güncellemelerini dinle
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    console.log('Sayfa yüklendi:', tab.url);
  }
});
