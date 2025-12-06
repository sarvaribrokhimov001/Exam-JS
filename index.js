
                    // search 
 const input = document.getElementById('search');
    const items = document.querySelectorAll('#list li');

    input.addEventListener('input', function () {
        const text = this.value.toLowerCase();

        items.forEach(item => {
            if (item.textContent.toLowerCase().includes(text)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    });