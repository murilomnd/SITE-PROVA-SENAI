document.addEventListener('DOMContentLoaded', function () {
    var video = document.getElementById('myVideo');
    
    if (video) {
        // Força o autoplay em navegadores que suportam, mesmo que o usuário tenha pausado
        video.play().catch(error => {
            console.error('Autoplay falhou: ', error);
        });

        // Reinicia o vídeo automaticamente ao final
        video.addEventListener('ended', function () {
            video.currentTime = 0; // Volta ao início do vídeo
            video.play(); // Recomeça a reprodução
        });
    } else {
        console.error('Elemento de vídeo não encontrado.');
    }
});
    