const locateBtn = document.getElementById('locateBtn');
const loader = document.getElementById('loader');
const statusText = document.getElementById('status');

function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject('Геолокацiя не поддѣрживается вашимъ браузѣромъ.');
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => reject('Не удалось опрѣдѣлить мѣстоположѣнiя.')
      );
    }
  });
}

locateBtn.addEventListener('click', () => {
  loader.style.display = 'block';
  statusText.textContent = 'Опрѣдѣляемъ мѣстоположѣнiя...';

  getLocation()
    .then((pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      statusText.textContent = `Координатъ: ${lat.toFixed(5)}, ${lon.toFixed(5)}. Открываемъ карту...`;

      
      window.location.href = `https://www.google.com/maps?q=${lat},${lon}`;
    })
    .catch((err) => {
      statusText.textContent = err;
    })
    .finally(() => {
      loader.style.display = 'none';
    });
});
