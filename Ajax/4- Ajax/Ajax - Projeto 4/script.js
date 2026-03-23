
$(document).ready(function () {
    
    // 2. Fica "escutando" o clique no botão
    $('#getWeatherBtn').on('click', function () {
        var city = $('#cityInput').val();
        
       
        if (city.trim() !== '') {
            getWeather(city);
            console.log(city);
        }
    });
});

// 3. A função que faz a comunicação com o Servidor (AJAX)
function getWeather(city) {
    var apiKey = 'd49f16dd003a42f9ff36c42680e4fd3c';
    var apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

    // O comando AJAX na prática!
    $.ajax({
        url: apiUrl,
        type: 'GET',
        data: {
            q: city,
            appid: apiKey,
            units: 'metric'
        },
        success: function (data) {
            console.log(data);
            // Deu certo! O servidor devolveu o JSON e mandamos para a tela
            displayWeather(data);
        },
        error: function (error) {
            console.log(error);
            // Deu ruim (ex: cidade não existe). Mostramos o erro.
            showError();
        }
    });
}


function displayWeather(data) {
    // Monta um bloco de texto misturando as tags do HTML com os dados do JSON
    var weatherInfo = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperatura: ${data.main.temp} °C</p>
        <p>Condição: ${data.weather[0].description}</p>
        <p>Umidade: ${data.main.humidity} %</p>
    `;

    
    $('#weatherInfo').html(weatherInfo);
}


function showError() {
    $('#weatherInfo').html('<p>Erro ao obter a previsão do tempo.</p>');
}