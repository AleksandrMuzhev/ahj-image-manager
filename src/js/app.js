class ImageManager {
    constructor() {
        this.dropZone = null;
        this.fileInput = null;
        this.gallery = null;
        this.images = [];
        this.nextId = 1;
        this.init();
    }

    init() {
        this.dropZone = document.getElementById('drop-zone');
        this.fileInput = document.getElementById('file-input');
        this.gallery = document.getElementById('gallery');

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        // Клик по зоне для выбора файла
        this.dropZone.addEventListener('click', () => this.fileInput.click());

        // Выбор файлов через input
        this.fileInput.addEventListener('change', (e) => this.handleFiles(e.target.files));

        // Drag and Drop события
        this.dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.dropZone.classList.add('drag-over');
        });

        this.dropZone.addEventListener('dragleave', () => {
            this.dropZone.classList.remove('drag-over');
        });

        this.dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.dropZone.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            this.handleFiles(files);
        });
    }

    handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                this.loadImage(file);
            }
        });
        // Очищаем input, чтобы можно было загрузить тот же файл снова
        this.fileInput.value = '';
    }

    loadImage(file) {
        const reader = new FileReader();

        reader.onload = (e) => {
            const imageData = {
                id: this.nextId++,
                src: e.target.result,
                name: file.name,
                size: file.size,
                type: file.type
            };
            this.images.push(imageData);
            this.render();
        };

        reader.readAsDataURL(file);
    }

    deleteImage(id) {
        this.images = this.images.filter(img => img.id !== id);
        this.render();
    }

    render() {
        if (this.images.length === 0) {
            this.gallery.innerHTML = '<div class="empty-gallery">Нет изображений. Добавьте первое!</div>';
            return;
        }

        this.gallery.innerHTML = '';

        this.images.forEach(image => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.dataset.id = image.id;

            item.innerHTML = `
                <div class="image-container">
                    <img class="gallery-img" src="${image.src}" alt="${image.name}">
                </div>
                <div class="image-info">
                    <span>${image.name.length > 20 ? image.name.substring(0, 17) + '...' : image.name}</span>
                    <span>${(image.size / 1024).toFixed(1)} KB</span>
                </div>
                <button class="delete-image-btn" data-id="${image.id}">✕</button>
            `;

            const deleteBtn = item.querySelector('.delete-image-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteImage(image.id);
            });

            this.gallery.appendChild(item);
        });
    }
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    new ImageManager();
});