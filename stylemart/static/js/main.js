// Cart functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.getAttribute('data-id');

            // Update button text temporarily
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';

            // Revert after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalHTML;
            }, 2000);

            // In a real app, you would send an AJAX request to the server
            console.log(`Added product ${productId} to cart`);
        });
    });

    // Quantity selector
    const minusButtons = document.querySelectorAll('.quantity-btn.minus');
    const plusButtons = document.querySelectorAll('.quantity-btn.plus');

    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.nextElementSibling;
            if (parseInt(input.value) > 1) {
                input.value = parseInt(input.value) - 1;
            }
        });
    });

    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            input.value = parseInt(input.value) + 1;
        });
    });

    // Product filtering
    const filterSelects = document.querySelectorAll('.filter-group select');

    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            // In a real app, you would submit the filter form or make an AJAX request
            console.log(`Filter changed: ${this.id} = ${this.value}`);
        });
    });
});