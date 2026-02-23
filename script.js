
    (function() {
      // NAVBAR SCROLL EFFECT
      const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });

      // MAP INIT (Leaflet safe after library load)
      function initMap() {
        if (typeof L === 'undefined') {
          console.warn('Leaflet not yet loaded — retrying...');
          setTimeout(initMap, 100);
          return;
        }
        const map = L.map('map').setView([37.7749, -122.4194], 15);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
        L.marker([37.7749, -122.4194]).addTo(map)
          .bindPopup('<b>Brew & Bean</b><br>123 Coffee Lane').openPopup();
      }
      window.addEventListener('load', initMap);

      // FORM VALIDATION (required + phone pattern)
      const form = document.getElementById('orderForm');
      const nameInput = document.getElementById('name');
      const phoneInput = document.getElementById('phone');
      const itemsInput = document.getElementById('items');
      const errorName = document.getElementById('errorName');
      const errorPhone = document.getElementById('errorPhone');
      const errorItems = document.getElementById('errorItems');
      const submitBtn = document.getElementById('submitOrder');

      function validatePhone(phone) {
        const digits = phone.replace(/\D/g, '');
        return digits.length === 10;   // accept any formatting, must have 10 digits
      }

      function showError(input, errorEl, message, show) {
        if (show) {
          input.classList.add('invalid');
          errorEl.style.display = 'block';
          errorEl.textContent = message;
        } else {
          input.classList.remove('invalid');
          errorEl.style.display = 'none';
        }
      }

      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        let isValid = true;

        // name required
        if (!nameInput.value.trim()) {
          showError(nameInput, errorName, 'Please enter your name', true);
          isValid = false;
        } else {
          showError(nameInput, errorName, '', false);
        }

        // phone required + pattern (10 digits)
        const phoneVal = phoneInput.value.trim();
        if (!phoneVal) {
          showError(phoneInput, errorPhone, 'Phone number is required', true);
          isValid = false;
        } else if (!validatePhone(phoneVal)) {
          showError(phoneInput, errorPhone, 'Enter a valid 10-digit US number', true);
          isValid = false;
        } else {
          showError(phoneInput, errorPhone, '', false);
        }

        // items required
        if (!itemsInput.value.trim()) {
          showError(itemsInput, errorItems, 'Please describe your order', true);
          isValid = false;
        } else {
          showError(itemsInput, errorItems, '', false);
        }

        if (isValid) {
          alert('Order request sent! (demo)');
        }
      });

      // smooth scroll for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          if (href === "#") return;
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
    })();