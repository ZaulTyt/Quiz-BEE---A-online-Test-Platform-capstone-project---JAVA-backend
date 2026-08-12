class ModalComponent {
    static create(options) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: ${options.width || '500px'}">
                <div class="modal-header">
                    <h3>${options.title || 'Modal Title'}</h3>
                    <button class="close-modal" style="background: none; border: none; color: white; font-size: 1.5rem;">&times;</button>
                </div>
                <div class="modal-body">
                    ${options.content || ''}
                </div>
                <div class="modal-footer">
                    ${options.buttons ? options.buttons.map(btn => `
                        <button class="btn btn-${btn.type}" data-action="${btn.action}">${btn.text}</button>
                    `).join('') : '<button class="btn btn-primary" data-action="close">Close</button>'}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelectorAll('.close-modal, [data-action="close"]').forEach(btn => {
            btn.addEventListener('click', () => modal.remove());
        });
        
        if (options.onConfirm) {
            const confirmBtn = modal.querySelector('[data-action="confirm"]');
            if (confirmBtn) {
                confirmBtn.addEventListener('click', () => {
                    options.onConfirm();
                    modal.remove();
                });
            }
        }
        
        modal.classList.add('active');
        
        return modal;
    }
}