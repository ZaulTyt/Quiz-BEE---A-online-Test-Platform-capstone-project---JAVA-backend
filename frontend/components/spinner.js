class SpinnerComponent {
    static overlay = null;
    
    static show(message = 'Loading...') {
        if (!this.overlay) {
            this.overlay = document.createElement('div');
            this.overlay.className = 'loading-overlay';
            this.overlay.innerHTML = `
                <div style="text-align: center;">
                    <div class="spinner"></div>
                    <p style="color: white; margin-top: 1rem;" id="spinnerMessage">${message}</p>
                </div>
            `;
            document.body.appendChild(this.overlay);
        } else {
            const msgEl = this.overlay.querySelector('#spinnerMessage');
            if (msgEl) msgEl.textContent = message;
        }
        
        this.overlay.classList.add('active');
    }
    
    static hide() {
        if (this.overlay) {
            this.overlay.classList.remove('active');
        }
    }
    
    static setMessage(message) {
        if (this.overlay) {
            const msgEl = this.overlay.querySelector('#spinnerMessage');
            if (msgEl) msgEl.textContent = message;
        }
    }
}