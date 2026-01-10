const gallery = document.getElementById("gallery");

function loadImages() {
    const images = JSON.parse(localStorage.getItem("gallery")) || [];
    gallery.innerHTML = "";

    images.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${item.image}">
            <p>${item.caption}</p>
            <a href="${item.image}" download>Baixar foto</a>
        `;

        gallery.appendChild(card);
    });
}

function addImage() {
    const fileInput = document.getElementById("imageInput");
    const captionInput = document.getElementById("captionInput");

    if (!fileInput.files[0]) {
        alert("Selecione uma imagem.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        const images = JSON.parse(localStorage.getItem("gallery")) || [];

        images.push({
            image: reader.result,
            caption: captionInput.value || "Sem legenda"
        });

        localStorage.setItem("gallery", JSON.stringify(images));
        loadImages();

        fileInput.value = "";
        captionInput.value = "";
    };

    reader.readAsDataURL(fileInput.files[0]);
}

loadImages();
