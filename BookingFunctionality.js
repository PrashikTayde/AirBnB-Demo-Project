document.addEventListener('DOMContentLoaded', () => {
    // 1. Get DOM Elements
    const gridItems = document.querySelectorAll('.grid-items');
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.getElementById('closeBtn');

    // Modal text spans
    const modalLocation = document.getElementById('modalPropertyLocation');
    const modalPriceSpan = document.getElementById('modalPrice');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const priceBreakdown = document.getElementById('priceBreakdown');
    const calcBasePrice = document.getElementById('calcBasePrice');
    const calcNights = document.getElementById('calcNights');
    const calcTotal = document.getElementById('calcTotal');

    let currentPricePerNight = 0;

    // Make sure we actually found the grid items (Helpful for debugging)
    console.log(`Found ${gridItems.length} properties on the page.`);

    // 2. Open Modal and grab data from the clicked card
    gridItems.forEach(item => {
        // Optional UX improvement: Make the cards look clickable!
        item.style.cursor = 'pointer';

        item.addEventListener('click', () => {
            // Find the location and price from the clicked card's HTML
            const locationText = item.querySelector('.d1 span:first-child').innerText;
            const priceText = item.querySelector('aside > span:last-child').innerText;
            
            // Extract just the number from ex. "₹7,418 night" (Remove symbols and commas)
            currentPricePerNight = parseInt(priceText.replace(/[^0-9]/g, ''));

            // Update modal UI
            modalLocation.innerText = locationText;
            modalPriceSpan.innerText = currentPricePerNight.toLocaleString('en-IN');
            
            // Reset inputs and totals
            checkinInput.value = '';
            checkoutInput.value = '';
            priceBreakdown.style.display = 'none';

            // Show Modal
            modal.style.display = 'flex';
        });
    });

    // 3. Close Modal Logic
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close when clicking outside the modal box
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 4. Calculate Nights and Total Price
    function calculateTotal() {
        if (checkinInput.value && checkoutInput.value) {
            const checkinDate = new Date(checkinInput.value);
            const checkoutDate = new Date(checkoutInput.value);
            
            // Calculate the difference in time
            const timeDifference = checkoutDate.getTime() - checkinDate.getTime();
            
            // Convert time difference to days (1000ms * 60s * 60m * 24hr)
            const nights = timeDifference / (1000 * 3600 * 24);

            if (nights > 0) {
                const total = nights * currentPricePerNight;
                
                // Update the UI
                calcBasePrice.innerText = currentPricePerNight.toLocaleString('en-IN');
                calcNights.innerText = nights;
                calcTotal.innerText = total.toLocaleString('en-IN');
                
                // Show the breakdown
                priceBreakdown.style.display = 'block';
            } else {
                alert("Check-out date must be after Check-in date!");
                checkoutInput.value = '';
                priceBreakdown.style.display = 'none';
            }
        }
    }

    // Add event listeners to the date inputs
    checkinInput.addEventListener('change', calculateTotal);
    checkoutInput.addEventListener('change', calculateTotal);

    // Reserve Button Alert
    document.getElementById('reserveBtn').addEventListener('click', () => {
        if (priceBreakdown.style.display === 'block') {
            alert(`Success! You have booked ${modalLocation.innerText} for ${calcNights.innerText} nights. Total paid: ₹${calcTotal.innerText}`);
            modal.style.display = 'none';
        } else {
            alert("Please select valid Check-in and Check-out dates first.");
        }
    });
});