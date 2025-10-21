// Casa Rosada - Detector de Intrusos con p5.js
class IntrusionDetector {
    constructor() {
        this.model = null;
        this.isListening = false;
        this.isModelLoaded = false;
        this.currentPrediction = null;
        this.sensitivity = 0.7;
        this.isIntruderDetected = false;
        
        // p5.js variables
        this.houseColor = [255, 182, 211]; // Pink
        this.roofColor = [139, 69, 19]; // Brown
        this.windowColor = [0, 0, 0]; // Black
        this.lightColor = [255, 255, 0]; // Yellow for lights
        this.lightsOn = false;
        this.lightIntensity = 0;
        
        // DOM elements
        this.statusIndicator = document.getElementById('statusIndicator');
        this.statusText = document.getElementById('statusText');
        this.detectedClass = document.getElementById('detectedClass');
        this.confidenceFill = document.getElementById('confidenceFill');
        this.confidencePercentage = document.getElementById('confidencePercentage');
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.testBtn = document.getElementById('testBtn');
        this.sensitivitySlider = document.getElementById('sensitivitySlider');
        this.sensitivityValue = document.getElementById('sensitivityValue');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.alarmStatus = document.getElementById('alarmStatus');
        
        this.init();
    }
    
    async init() {
        this.setupEventListeners();
        this.setupP5Canvas();
        await this.loadModel();
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startListening());
        this.stopBtn.addEventListener('click', () => this.stopListening());
        this.testBtn.addEventListener('click', () => this.testAlarm());
        
        this.sensitivitySlider.addEventListener('input', (e) => {
            this.sensitivity = parseFloat(e.target.value);
            this.sensitivityValue.textContent = Math.round(this.sensitivity * 100) + '%';
        });
    }
    
    setupP5Canvas() {
        // p5.js setup
        const sketch = (p) => {
            p.setup = () => {
                const container = document.getElementById('p5-container');
                const canvas = p.createCanvas(container.offsetWidth, 400);
                canvas.parent('p5-container');
                p.colorMode(p.RGB, 255);
            };
            
            p.draw = () => {
                // Clear background
                p.background(135, 206, 235); // Sky blue
                
                // Draw ground
                p.fill(144, 238, 144); // Light green
                p.noStroke();
                p.rect(0, p.height * 0.7, p.width, p.height * 0.3);
                
                // Draw house
                this.drawHouse(p);
                
                // Draw lights if intruder detected
                if (this.lightsOn) {
                    this.drawLights(p);
                }
            };
            
            p.windowResized = () => {
                const container = document.getElementById('p5-container');
                p.resizeCanvas(container.offsetWidth, 400);
            };
        };
        
        new p5(sketch);
    }
    
    drawHouse(p) {
        const centerX = p.width / 2;
        const houseY = p.height * 0.4;
        const houseWidth = 200;
        const houseHeight = 150;
        
        // House body (pink)
        p.fill(this.houseColor[0], this.houseColor[1], this.houseColor[2]);
        p.stroke(0);
        p.strokeWeight(2);
        p.rect(centerX - houseWidth/2, houseY, houseWidth, houseHeight);
        
        // Roof (brown)
        p.fill(this.roofColor[0], this.roofColor[1], this.roofColor[2]);
        p.triangle(
            centerX - houseWidth/2, houseY,
            centerX + houseWidth/2, houseY,
            centerX, houseY - 80
        );
        
        // Door (brown)
        p.fill(this.roofColor[0], this.roofColor[1], this.roofColor[2]);
        p.rect(centerX - 20, houseY + houseHeight - 60, 40, 60);
        
        // Windows (black)
        p.fill(this.windowColor[0], this.windowColor[1], this.windowColor[2]);
        p.rect(centerX - 60, houseY + 30, 30, 40); // Left window
        p.rect(centerX + 30, houseY + 30, 30, 40); // Right window
        
        // Window frames
        p.stroke(255);
        p.strokeWeight(2);
        p.line(centerX - 45, houseY + 30, centerX - 45, houseY + 70); // Left window vertical
        p.line(centerX - 60, houseY + 50, centerX - 30, houseY + 50); // Left window horizontal
        p.line(centerX + 45, houseY + 30, centerX + 45, houseY + 70); // Right window vertical
        p.line(centerX + 30, houseY + 50, centerX + 60, houseY + 50); // Right window horizontal
        
        // Door handle
        p.fill(255, 215, 0); // Gold
        p.noStroke();
        p.circle(centerX + 10, houseY + houseHeight - 30, 5);
    }
    
    drawLights(p) {
        const centerX = p.width / 2;
        const houseY = p.height * 0.4;
        
        // Light rays from windows
        p.stroke(this.lightColor[0], this.lightColor[1], this.lightColor[2], this.lightIntensity);
        p.strokeWeight(3);
        
        // Left window light
        p.line(centerX - 45, houseY + 50, centerX - 100, houseY + 20);
        p.line(centerX - 45, houseY + 50, centerX - 80, houseY - 10);
        p.line(centerX - 45, houseY + 50, centerX - 60, houseY + 80);
        
        // Right window light
        p.line(centerX + 45, houseY + 50, centerX + 100, houseY + 20);
        p.line(centerX + 45, houseY + 50, centerX + 80, houseY - 10);
        p.line(centerX + 45, houseY + 50, centerX + 60, houseY + 80);
        
        // Light glow effect
        p.noStroke();
        p.fill(this.lightColor[0], this.lightColor[1], this.lightColor[2], this.lightIntensity * 0.3);
        p.circle(centerX - 45, houseY + 50, 40);
        p.circle(centerX + 45, houseY + 50, 40);
        
        // Animate light intensity
        this.lightIntensity = 255 * (0.5 + 0.5 * Math.sin(Date.now() * 0.01));
    }
    
    async loadModel() {
        try {
            this.showLoading(true);
            
            // Load the Teachable Machine speech model
            const modelURL = 'https://teachablemachine.withgoogle.com/models/nIz6bu5pj/';
            this.model = await tmSpeech.load(modelURL + 'model.json', modelURL + 'metadata.json');
            
            this.isModelLoaded = true;
            this.showLoading(false);
            this.updateStatus('inactive');
            
            console.log('Modelo de IA cargado exitosamente');
        } catch (error) {
            console.error('Error cargando el modelo:', error);
            this.showLoading(false);
            alert('Error al cargar el modelo de IA. Por favor, verifica tu conexión a internet.');
        }
    }
    
    async startListening() {
        if (!this.isModelLoaded) {
            alert('El modelo aún se está cargando. Por favor, espera un momento.');
            return;
        }
        
        try {
            this.isListening = true;
            this.updateStatus('listening');
            this.startBtn.disabled = true;
            this.stopBtn.disabled = false;
            
            // Start listening with the speech model
            await this.model.listen((result) => {
                this.processPrediction(result);
            }, {
                includeSpectrogram: true,
                probabilityThreshold: this.sensitivity
            });
            
            console.log('Iniciando detección de intrusos');
        } catch (error) {
            console.error('Error accediendo al micrófono:', error);
            alert('No se pudo acceder al micrófono. Por favor, permite el acceso y vuelve a intentar.');
            this.stopListening();
        }
    }
    
    stopListening() {
        this.isListening = false;
        this.updateStatus('inactive');
        this.startBtn.disabled = false;
        this.stopBtn.disabled = true;
        
        // Stop the speech model listening
        if (this.model && this.model.stopListening) {
            this.model.stopListening();
        }
        
        // Reset detection
        this.resetDetection();
        
        console.log('Deteniendo detección de intrusos');
    }
    
    processPrediction(result) {
        // Extract prediction data from speech model result
        const prediction = result.predictions || result;
        
        if (!prediction || prediction.length === 0) {
            return;
        }
        
        // Find the class with highest probability
        let maxProbability = 0;
        let detectedClassIndex = 0;
        
        prediction.forEach((p, index) => {
            const probability = p.probability || p.score || 0;
            if (probability > maxProbability) {
                maxProbability = probability;
                detectedClassIndex = index;
            }
        });
        
        const className = prediction[detectedClassIndex].className || prediction[detectedClassIndex].label || 'Desconocido';
        const confidence = Math.round(maxProbability * 100);
        
        this.currentPrediction = {
            className: className,
            confidence: confidence,
            probability: maxProbability
        };
        
        // Update UI
        this.updateDetectionResults(className, confidence);
        
        // Check for intruder detection
        if (className.toLowerCase().includes('class 2') || className.toLowerCase().includes('clase 2')) {
            this.detectIntruder();
        } else {
            this.clearIntruderDetection();
        }
        
        console.log(`Detectado: ${className} (${confidence}%)`);
    }
    
    detectIntruder() {
        if (!this.isIntruderDetected) {
            this.isIntruderDetected = true;
            this.lightsOn = true;
            this.updateStatus('detecting-intruder');
            this.updateAlarmStatus('alert', 'DETECTANDO INTRUSO');
            
            // Change house colors to alert mode
            this.houseColor = [255, 100, 100]; // Red tint
            this.roofColor = [200, 50, 50]; // Darker red
            
            console.log('🚨 INTRUSO DETECTADO - ACTIVANDO ALARMA');
        }
    }
    
    clearIntruderDetection() {
        if (this.isIntruderDetected) {
            this.isIntruderDetected = false;
            this.lightsOn = false;
            this.updateStatus('listening');
            this.updateAlarmStatus('secure', 'Sistema Seguro');
            
            // Restore normal house colors
            this.houseColor = [255, 182, 211]; // Pink
            this.roofColor = [139, 69, 19]; // Brown
            
            console.log('✅ Sistema seguro - Alarma desactivada');
        }
    }
    
    resetDetection() {
        this.clearIntruderDetection();
        this.detectedClass.textContent = 'Ninguna';
        this.updateConfidence(0);
        this.updateAlarmStatus('secure', 'Sistema Seguro');
    }
    
    testAlarm() {
        // Simulate intruder detection for testing
        this.detectIntruder();
        
        // Auto-clear after 3 seconds
        setTimeout(() => {
            if (!this.isListening) {
                this.clearIntruderDetection();
            }
        }, 3000);
        
        console.log('🔧 Probando alarma de intrusos');
    }
    
    updateDetectionResults(className, confidence) {
        this.detectedClass.textContent = className;
        this.updateConfidence(confidence);
    }
    
    updateConfidence(percentage) {
        this.confidenceFill.style.width = percentage + '%';
        this.confidencePercentage.textContent = percentage + '%';
    }
    
    updateStatus(status) {
        // Remove all status classes
        this.statusIndicator.classList.remove('active', 'listening', 'detecting-intruder');
        
        switch (status) {
            case 'inactive':
                this.statusText.textContent = 'INACTIVO';
                break;
            case 'listening':
                this.statusIndicator.classList.add('listening');
                this.statusText.textContent = 'ESCUCHANDO';
                break;
            case 'detecting-intruder':
                this.statusIndicator.classList.add('detecting-intruder');
                this.statusText.textContent = 'DETECTANDO INTRUSO';
                break;
        }
    }
    
    updateAlarmStatus(type, text) {
        this.alarmStatus.className = `alarm-status ${type}`;
        this.alarmStatus.querySelector('.alarm-text').textContent = text;
    }
    
    showLoading(show) {
        if (show) {
            this.loadingIndicator.classList.add('show');
        } else {
            this.loadingIndicator.classList.remove('show');
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.intrusionDetector = new IntrusionDetector();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.intrusionDetector && window.intrusionDetector.isListening) {
        console.log('Página oculta, pausando detección');
    } else if (!document.hidden && window.intrusionDetector && window.intrusionDetector.isListening) {
        console.log('Página visible, reanudando detección');
    }
});

// Export for global access
window.IntrusionDetector = IntrusionDetector;