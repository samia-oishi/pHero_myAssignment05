document.addEventListener('DOMContentLoaded', function () {
  // declared navbar counters
  var heartCountEl = document.getElementById('heartCount');
  var coinCountEl  = document.getElementById('coinCount');
  var copyCountEl  = document.getElementById('copyCount');
  //changed the string into numbers for the counter to add or minus values properly
  var hearts = parseInt(heartCountEl.innerText);
  var coins  = parseInt(coinCountEl.innerText);
  var copies = parseInt(copyCountEl.innerText);
  //Event delegation on cards container
  var cardsContainer = document.querySelector('.cards');
  var historyList    = document.getElementById('historyList');
  cardsContainer.addEventListener('click', function (e) {
    var node = e.target;
    var button = null;
    while (node !== cardsContainer) {
      if (node.tagName === 'BUTTON') { button = node; break; }
      node = node.parentNode;
    }
    var isHeart = button.querySelector('i.fa-heart') !== null;
    var isCopy  = button.querySelector('i.fa-copy')  !== null;
    var isCall  = button.querySelector('i.fa-phone') !== null;

    var card = button.parentNode;
    while (card.id.indexOf('card') !== 0) {
      card = card.parentNode;
    }

    var nameEl   = card.querySelector('div.mb-4 p.font-bold');
    var numberEl = card.querySelector('div.mb-5 p.font-bold');
    var serviceName = nameEl.innerText.trim();
    var serviceNum  = numberEl.innerText.trim();

    // HEART
    if (isHeart) {
      hearts += 1;
      heartCountEl.innerText = hearts;
    }

    // COPY
    if (isCopy) {
      var tempInput = document.createElement('input');
      tempInput.value = serviceNum;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      copies += 1;
      copyCountEl.innerText = copies;
      alert('Number copied: ' + serviceNum);
    }

    // CALL & HHISTORY
    if (isCall) {
      if (coins < 20) {
        alert('Not enough coins. You need 20 coins to make a call.');
        return;
      }
      coins -= 20;
      coinCountEl.innerText = coins;
      alert('Calling ' + serviceName + ' at ' + serviceNum + '...');

      var now = new Date();
      var timeString = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });

      var row = document.createElement('div');
      row.className = 'text-sm h-20 px-2 py-3 bg-gray-100 rounded-xl shadow-sm flex justify-between items-center';
      row.innerHTML =
        '<div>' +
          '<p class="font-semibold">' + serviceName + '</p>' +
          '<p class="text-sm text-gray-600">' + serviceNum + '</p>' +
        '</div>' +
        '<div>' +
          '<p class="text-sm text-gray-500">' + timeString + '</p>' +
        '</div>';
      historyList.appendChild(row);
    }
  });

  // Clear history
  var clearBtn = document.getElementById('clearHistoryBtn');
  clearBtn.addEventListener('click', function () {
    historyList.innerHTML = '';
  });
});
