const galleryGrid = document.getElementById('galleryGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
let page = 1;
const limit = 15; 

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const captionText = document.getElementById("caption");
const span = document.getElementsByClassName("close")[0];

const fetchImages = async () => {
    try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
        const data = await response.json();

        if (page === 1) {
            galleryGrid.innerHTML = '';
        }

        renderImages(data);
    } catch (error) {
        console.error("Error fetching images:", error);
        galleryGrid.innerHTML += `<p style="text-align:center; grid-column: 1/-1;">Error loading images. Please try again.</p>`;
    }
};

const renderImages = (images) => {
    images.forEach(image => {
        const item = document.createElement('div');
        item.classList.add('gallery-item');

        const imageUrl = `https://picsum.photos/id/${image.id}/600/600`;

        item.innerHTML = `
            <img src="${imageUrl}" class="gallery-img" alt="${image.author}" loading="lazy">
            <div class="overlay">
                <p class="author"><i class="fas fa-user-circle me-1"></i> ${image.author}</p>
            </div>
        `;

        item.addEventListener('click', () => {
            openModal(image.download_url, image.author);
        });

        galleryGrid.appendChild(item);
    });
};

loadMoreBtn.addEventListener('click', () => {
    page++;
    fetchImages();
});

const openModal = (url, author) => {
    modal.style.display = "block";
    modalImg.src = url; 
    captionText.innerHTML = `Photo by <b>${author}</b>`;
}

span.onclick = function () {
    modal.style.display = "none";
}

fetchImages();
