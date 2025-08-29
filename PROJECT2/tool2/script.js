class UniversalConverter {
    constructor() {
        this.units = this.initializeUnits();
        this.conversionHistory = [];
        this.initializeElements();
        this.bindEvents();
        this.populateUnits();
        this.generateUnitsReference();
        this.loadHistory();
    }

    initializeUnits() {
        return {
            // LUNGHEZZA
            'length': {
                'meter': { name: 'Metro (m)', symbol: 'm', factor: 1 },
                'centimeter': { name: 'Centimetro (cm)', symbol: 'cm', factor: 0.01 },
                'millimeter': { name: 'Millimetro (mm)', symbol: 'mm', factor: 0.001 },
                'micrometer': { name: 'Micrometro (μm)', symbol: 'μm', factor: 1e-6 },
                'nanometer': { name: 'Nanometro (nm)', symbol: 'nm', factor: 1e-9 },
                'angstrom': { name: 'Angstrom (Å)', symbol: 'Å', factor: 1e-10 },
                'picometer': { name: 'Picometro (pm)', symbol: 'pm', factor: 1e-12 },
            },

            // VOLUME
            'volume': {
                'liter': { name: 'Litro (L)', symbol: 'L', factor: 1 },
                'milliliter': { name: 'Millilitro (mL)', symbol: 'mL', factor: 0.001 },
                'cubic_meter': { name: 'Metro cubo (m³)', symbol: 'm³', factor: 1000 },
                'cubic_decimeter': { name: 'Decimetro cubo (dm³)', symbol: 'dm³', factor: 1 },
                'cubic_centimeter': { name: 'Centimetro cubo (cm³)', symbol: 'cm³', factor: 0.001 },
            },

            // MASSA
            'mass': {
                'gram': { name: 'Grammo (g)', symbol: 'g', factor: 1 },
                'kilogram': { name: 'Chilogrammo (kg)', symbol: 'kg', factor: 1000 },
                'milligram': { name: 'Milligrammo (mg)', symbol: 'mg', factor: 0.001 },
                'microgram': { name: 'Microgrammo (μg)', symbol: 'μg', factor: 1e-6 },
                'tonne': { name: 'Tonnellata (t)', symbol: 't', factor: 1e6 },
                'atomic_mass': { name: 'Unità massa atomica (u)', symbol: 'u', factor: 1.66054e-24 },
            },

            // PRESSIONE
            'pressure': {
                'pascal': { name: 'Pascal (Pa)', symbol: 'Pa', factor: 1 },
                'kilopascal': { name: 'Kilopascal (kPa)', symbol: 'kPa', factor: 1000 },
                'atmosphere': { name: 'Atmosfera (atm)', symbol: 'atm', factor: 101325 },
                'bar': { name: 'Bar', symbol: 'bar', factor: 100000 },
                'torr': { name: 'Torr', symbol: 'Torr', factor: 133.322 },
                'mmhg': { name: 'Millimetro di mercurio (mmHg)', symbol: 'mmHg', factor: 133.322 },
                'psi': { name: 'Libbre per pollice quadro (psi)', symbol: 'psi', factor: 6895 },
            },

            // TEMPERATURA (gestione speciale)
            'temperature': {
                'celsius': { name: 'Celsius (°C)', symbol: '°C' },
                'kelvin': { name: 'Kelvin (K)', symbol: 'K' },
                'fahrenheit': { name: 'Fahrenheit (°F)', symbol: '°F' },
            },

            // ENERGIA
            'energy': {
                'joule': { name: 'Joule (J)', symbol: 'J', factor: 1 },
                'kilojoule': { name: 'Kilojoule (kJ)', symbol: 'kJ', factor: 1000 },
                'calorie': { name: 'Caloria (cal)', symbol: 'cal', factor: 4.184 },
                'kilocalorie': { name: 'Kilocaloria (kcal)', symbol: 'kcal', factor: 4184 },
                'electronvolt': { name: 'Elettronvolt (eV)', symbol: 'eV', factor: 1.602176e-19 },
                'watt_hour': { name: 'Watt-ora (Wh)', symbol: 'Wh', factor: 3600 },
            },

            // CONCENTRAZIONE (gestione speciale per alcune unità)
            'concentration': {
                'molar': { name: 'Molarità (M)', symbol: 'M' },
                'molal': { name: 'Molalità (m)', symbol: 'm' },
                'percent_ww': { name: 'Percentuale peso/peso (% w/w)', symbol: '% w/w' },
                'percent_wv': { name: 'Percentuale peso/volume (% w/v)', symbol: '% w/v' },
                'ppm': { name: 'Parti per milione (ppm)', symbol: 'ppm' },
                'ppb': { name: 'Parti per miliardo (ppb)', symbol: 'ppb' },
            },

            // QUANTITÀ DI SOSTANZA
            'amount': {
                'mole': { name: 'Mole (mol)', symbol: 'mol', factor: 1 },
                'millimole': { name: 'Millimole (mmol)', symbol: 'mmol', factor: 0.001 },
                'micromole': { name: 'Micromole (μmol)', symbol: 'μmol', factor: 1e-6 },
            },

            // DENSITÀ
            'density': {
                'g_cm3': { name: 'Grammo per cm³ (g/cm³)', symbol: 'g/cm³', factor: 1 },
                'kg_m3': { name: 'Chilogrammo per m³ (kg/m³)', symbol: 'kg/m³', factor: 0.001 },
                'g_ml': { name: 'Grammo per mL (g/mL)', symbol: 'g/mL', factor: 1 },
            },

            // FORZA
            'force': {
                'newton': { name: 'Newton (N)', symbol: 'N', factor: 1 },
                'dyne': { name: 'Dyne', symbol: 'dyn', factor: 1e-5 },
            },

            // VISCOSITÀ
            'viscosity': {
                'pascal_second': { name: 'Pascal secondo (Pa·s)', symbol: 'Pa·s', factor: 1 },
                'poise': { name: 'Poise (P)', symbol: 'P', factor: 0.1 },
            }
        };
    }

    initializeElements() {
        this.inputValue = document.getElementById('inputValue');
        this.outputValue = document.getElementById('outputValue');
        this.fromUnit = document.getElementById('fromUnit');
        this.toUnit = document.getElementById('toUnit');
        this.swapBtn = document.getElementById('swapBtn');
        this.quickConversions = document.getElementById('quickConversions');
        this.quickResults = document.getElementById('quickResults');
        this.historySection = document.getElementById('historySection');
        this.historyList = document.getElementById('historyList');
        this.clearHistory = document.getElementById('clearHistory');
        this.unitsGrid = document.getElementById('unitsGrid');
        this.filterBtns = document.querySelectorAll('.filter-btn');
    }

    bindEvents() {
        this.inputValue.addEventListener('input', () => this.convert());
        this.fromUnit.addEventListener('change', () => this.convert());
        this.toUnit.addEventListener('change', () => this.convert());
        this.swapBtn.addEventListener('click', () => this.swapUnits());
        this.clearHistory.addEventListener('click', () => this.clearConversionHistory());

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterUnits(e.target.dataset.category));
        });
    }

    populateUnits() {
        const allUnits = [];
        
        Object.keys(this.units).forEach(category => {
            Object.keys(this.units[category]).forEach(unit => {
                const unitData = this.units[category][unit];
                allUnits.push({
                    value: `${category}_${unit}`,
                    text: unitData.name,
                    category: category
                });
            });
        });

        this.populateSelect(this.fromUnit, allUnits);
        this.populateSelect(this.toUnit, allUnits);
    }

    populateSelect(select, units) {
        select.innerHTML = '<option value="">Seleziona unità...</option>';
        
        units.forEach(unit => {
            const option = document.createElement('option');
            option.value = unit.value;
            option.textContent = unit.text;
            option.dataset.category = unit.category;
            select.appendChild(option);
        });
    }

    filterUnits(category) {
        // Aggiorna pulsanti attivi
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        // Filtra opzioni nei select
        [this.fromUnit, this.toUnit].forEach(select => {
            Array.from(select.options).forEach(option => {
                if (option.value === '') {
                    option.style.display = 'block';
                    return;
                }
                
                if (category === 'all' || option.dataset.category === category) {
                    option.style.display = 'block';
                } else {
                    option.style.display = 'none';
                }
            });
        });
    }

    convert() {
        const value = parseFloat(this.inputValue.value);
        const fromUnitValue = this.fromUnit.value;
        const toUnitValue = this.toUnit.value;

        if (!value || !fromUnitValue || !toUnitValue) {
            this.outputValue.value = '';
            this.quickConversions.style.display = 'none';
            return;
        }

        try {
            const result = this.performConversion(value, fromUnitValue, toUnitValue);
            this.outputValue.value = this.formatNumber(result);
            
            // Aggiungi alla cronologia
            this.addToHistory(value, fromUnitValue, result, toUnitValue);
            
            // Mostra conversioni rapide
            this.showQuickConversions(value, fromUnitValue);
            
        } catch (error) {
            this.outputValue.value = 'Errore';
            console.error('Errore conversione:', error);
        }
    }

    performConversion(value, fromUnitStr, toUnitStr) {
        const [fromCategory, fromUnit] = fromUnitStr.split('_');
        const [toCategory, toUnit] = toUnitStr.split('_');

        // Verifica che siano della stessa categoria
        if (fromCategory !== toCategory) {
            throw new Error('Impossibile convertire tra categorie diverse');
        }

        // Conversioni speciali per temperatura
        if (fromCategory === 'temperature') {
            return this.convertTemperature(value, fromUnit, toUnit);
        }

        // Conversioni standard con fattori
        const fromUnitData = this.units[fromCategory][fromUnit];
        const toUnitData = this.units[toCategory][toUnit];

        if (!fromUnitData.factor || !toUnitData.factor) {
            throw new Error('Conversione non supportata per questa categoria');
        }

        // Converti in unità base, poi nell'unità target
        const baseValue = value * fromUnitData.factor;
        const result = baseValue / toUnitData.factor;

        return result;
    }

    convertTemperature(value, fromUnit, toUnit) {
        // Converti tutto in Celsius prima
        let celsius;
        
        switch (fromUnit) {
            case 'celsius':
                celsius = value;
                break;
            case 'kelvin':
                celsius = value - 273.15;
                break;
            case 'fahrenheit':
                celsius = (value - 32) * 5/9;
                break;
            default:
                throw new Error('Unità temperatura non riconosciuta');
        }

        // Converti da Celsius all'unità target
        switch (toUnit) {
            case 'celsius':
                return celsius;
            case 'kelvin':
                return celsius + 273.15;
            case 'fahrenheit':
                return celsius * 9/5 + 32;
            default:
                throw new Error('Unità temperatura non riconosciuta');
        }
    }

    swapUnits() {
        const fromValue = this.fromUnit.value;
        const toValue = this.toUnit.value;
        const inputVal = this.inputValue.value;
        const outputVal = this.outputValue.value;

        this.fromUnit.value = toValue;
        this.toUnit.value = fromValue;
        this.inputValue.value = outputVal;
        
        if (inputVal && outputVal) {
            this.convert();
        }
    }

    showQuickConversions(value, fromUnitStr) {
        const [fromCategory] = fromUnitStr.split('_');
        const categoryUnits = this.units[fromCategory];
        
        this.quickResults.innerHTML = '';
        let count = 0;
        
        Object.keys(categoryUnits).forEach(unit => {
            if (count >= 6) return; // Massimo 6 conversioni rapide
            
            const toUnitStr = `${fromCategory}_${unit}`;
            if (toUnitStr === fromUnitStr) return;
            
            try {
                const result = this.performConversion(value, fromUnitStr, toUnitStr);
                const unitData = categoryUnits[unit];
                
                const quickItem = document.createElement('div');
                quickItem.className = 'quick-item';
                quickItem.innerHTML = `
                    <div class="quick-value">${this.formatNumber(result)}</div>
                    <div class="quick-unit">${unitData.symbol}</div>
                `;
                
                this.quickResults.appendChild(quickItem);
                count++;
            } catch (error) {
                // Ignora errori per conversioni rapide
            }
        });
        
        if (count > 0) {
            this.quickConversions.style.display = 'block';
        }
    }

    addToHistory(fromValue, fromUnit, toValue, toUnit) {
        const fromUnitData = this.getUnitData(fromUnit);
        const toUnitData = this.getUnitData(toUnit);
        
        const historyItem = {
            from: `${fromValue} ${fromUnitData.symbol}`,
            to: `${this.formatNumber(toValue)} ${toUnitData.symbol}`,
            timestamp: new Date().toLocaleString()
        };
        
        this.conversionHistory.unshift(historyItem);
        if (this.conversionHistory.length > 10) {
            this.conversionHistory = this.conversionHistory.slice(0, 10);
        }
        
        this.updateHistoryDisplay();
        this.saveHistory();
    }

    updateHistoryDisplay() {
        if (this.conversionHistory.length === 0) {
            this.historySection.style.display = 'none';
            return;
        }
        
        this.historyList.innerHTML = '';
        this.conversionHistory.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `${item.from} → ${item.to}`;
            this.historyList.appendChild(historyItem);
        });
        
        this.historySection.style.display = 'block';
    }

    clearConversionHistory() {
        this.conversionHistory = [];
        this.updateHistoryDisplay();
        this.saveHistory();
    }

    getUnitData(unitStr) {
        const [category, unit] = unitStr.split('_');
        return this.units[category][unit];
    }

    formatNumber(num) {
        if (num === 0) return '0';
        
        const absNum = Math.abs(num);
        
        if (absNum >= 1e6 || absNum <= 1e-6) {
            return num.toExponential(6);
        }
        
        if (absNum >= 1000) {
            return num.toLocaleString('it-IT', { maximumFractionDigits: 3 });
        }
        
        return parseFloat(num.toPrecision(8)).toString();
    }

    generateUnitsReference() {
        const categories = {
            'length': { name: 'Lunghezza', icon: 'fas fa-ruler' },
            'volume': { name: 'Volume', icon: 'fas fa-flask' },
            'mass': { name: 'Massa', icon: 'fas fa-weight' },
            'pressure': { name: 'Pressione', icon: 'fas fa-tachometer-alt' },
            'temperature': { name: 'Temperatura', icon: 'fas fa-thermometer-half' },
            'energy': { name: 'Energia', icon: 'fas fa-bolt' },
            'concentration': { name: 'Concentrazione', icon: 'fas fa-vial' },
            'amount': { name: 'Quantità sostanza', icon: 'fas fa-atom' },
            'density': { name: 'Densità', icon: 'fas fa-cube' },
            'force': { name: 'Forza', icon: 'fas fa-fist-raised' },
            'viscosity': { name: 'Viscosità', icon: 'fas fa-tint' }
        };
        
        Object.keys(categories).forEach(category => {
            const categoryData = categories[category];
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'unit-category';
            
            let unitsHtml = '';
            Object.keys(this.units[category]).forEach(unit => {
                const unitData = this.units[category][unit];
                unitsHtml += `<li>${unitData.name}</li>`;
            });
            
            categoryDiv.innerHTML = `
                <div class="category-name">
                    <i class="${categoryData.icon}"></i>
                    ${categoryData.name}
                </div>
                <ul class="unit-list">
                    ${unitsHtml}
                </ul>
            `;
            
            this.unitsGrid.appendChild(categoryDiv);
        });
    }

    saveHistory() {
        localStorage.setItem('converterHistory', JSON.stringify(this.conversionHistory));
    }

    loadHistory() {
        const saved = localStorage.getItem('converterHistory');
        if (saved) {
            this.conversionHistory = JSON.parse(saved);
            this.updateHistoryDisplay();
        }
    }
}

// Inizializza l'applicazione
document.addEventListener('DOMContentLoaded', () => {
    new UniversalConverter();
});
