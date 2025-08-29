     document.addEventListener('DOMContentLoaded', function() {
            const assignmentCells = document.querySelectorAll('.assignment-cell');
            const assignmentModal = new bootstrap.Modal(document.getElementById('assignmentModal'));
            const staffInput = document.getElementById('staffInput');
            const modalTimeInfo = document.getElementById('modalTimeInfo');
            const saveAssignmentBtn = document.getElementById('saveAssignment');
            const downloadBtn = document.getElementById('downloadBtn');
            
            let currentCell = null;

            // Cargar datos guardados
            loadSavedData();

            // Asignar event listeners a las celdas
            assignmentCells.forEach(cell => {
                cell.addEventListener('click', function() {
                    currentCell = this;
                    const day = this.getAttribute('data-day');
                    const time = this.getAttribute('data-time');
                    
                    modalTimeInfo.textContent = `${capitalizeFirstLetter(day)} - ${time}`;
                    staffInput.value = this.textContent.trim();
                    
                    assignmentModal.show();
                });
            });

            // Guardar asignación
            saveAssignmentBtn.addEventListener('click', function() {
                if (currentCell) {
                    currentCell.textContent = staffInput.value;
                    
                    // Guardar en localStorage
                    saveToLocalStorage(currentCell);
                    
                    assignmentModal.hide();
                }
            });

            // Descargar PDF
            downloadBtn.addEventListener('click', function() {
                generatePDF();
            });

            // Función para guardar en localStorage
            function saveToLocalStorage(cell) {
                const day = cell.getAttribute('data-day');
                const time = cell.getAttribute('data-time');
                const staff = cell.textContent;
                
                const key = `${day}-${time}`;
                localStorage.setItem(key, staff);
            }

            // Función para cargar datos guardados
            function loadSavedData() {
                assignmentCells.forEach(cell => {
                    const day = cell.getAttribute('data-day');
                    const time = cell.getAttribute('data-time');
                    
                    const key = `${day}-${time}`;
                    const savedStaff = localStorage.getItem(key);
                    
                    if (savedStaff) {
                        cell.textContent = savedStaff;
                    }
                });
            }

            // Función para capitalizar la primera letra
            function capitalizeFirstLetter(string) {
                return string.charAt(0).toUpperCase() + string.slice(1);
            }

            // Función para generar PDF
            function generatePDF() {
                const { jsPDF } = window.jspdf;
                
                // Capturar la tabla de programación
                html2canvas(document.querySelector('.schedule-table')).then(canvas => {
                    const imgData = canvas.toDataURL('image/png');
                    const pdf = new jsPDF('l', 'mm', 'a4');
                    const imgProps = pdf.getImageProperties(imgData);
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                    
                    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save('programacion_semanal.pdf');
                });
            }
        });
    