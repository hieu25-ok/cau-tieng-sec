// Đăng ký chạy ngoại tuyến và nhắc cài lên màn hình chính.
{
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let hide = false; try { hide = localStorage.getItem('cau-ins') === '1'; } catch { }
  if (ios && !installed && !hide) $('#ins').hidden = false;
  $('#insx').onclick = () => { $('#ins').hidden = true; try { localStorage.setItem('cau-ins', '1'); } catch { } };
  if (installed) navigator.storage?.persist?.().catch(() => { });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'offline-ready') toast('Đã tải xong. Giờ học được cả khi mất mạng.'); });
    navigator.serviceWorker.register('sw.js').catch(e => console.warn('Không bật được chế độ ngoại tuyến', e));
  }
}
