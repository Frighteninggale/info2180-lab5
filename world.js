window.onload = function() {
    const lookupBtn = document.getElementById('lookup');
    const resultDiv = document.getElementById('result');
    const countryInput = document.getElementById('country');

    lookupBtn.addEventListener('click', function() {
        const countryValue = countryInput.value.trim();
        const url = `./world.php?country=${encodeURIComponent(countryValue)}`;

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.text();
            })
            .then(data => {
                resultDiv.innerHTML = data;
            })
            .catch(error => {
                console.error('Fetch error:', error);
                resultDiv.innerHTML = "An error occurred while fetching data.";
            });
    });
};
