class UniversalChemicalBalancer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.reactionInput = document.getElementById('reactionInput');
        this.balanceBtn = document.getElementById('balanceBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.resultSection = document.getElementById('resultSection');
        this.resultContent = document.getElementById('resultContent');
        this.loadingSection = document.getElementById('loadingSection');
        this.errorSection = document.getElementById('errorSection');
        this.errorMessage = document.getElementById('errorMessage');
        this.examplePills = document.querySelectorAll('.example-pill');
    }

    bindEvents() {
        this.balanceBtn.addEventListener('click', () => this.balanceReaction());
        this.clearBtn.addEventListener('click', () => this.clearAll());
        
        this.reactionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.balanceReaction();
            }
        });

        this.examplePills.forEach(pill => {
            pill.addEventListener('click', () => {
                this.reactionInput.value = pill.dataset.reaction;
                this.reactionInput.focus();
            });
        });
    }

    clearAll() {
        this.reactionInput.value = '';
        this.hideAllSections();
        this.reactionInput.focus();
    }

    hideAllSections() {
        this.resultSection.style.display = 'none';
        this.loadingSection.style.display = 'none';
        this.errorSection.style.display = 'none';
    }

    showLoading() {
        this.hideAllSections();
        this.loadingSection.style.display = 'block';
    }

    showError(message) {
        this.hideAllSections();
        this.errorMessage.textContent = message;
        this.errorSection.style.display = 'block';
    }

    // METODO COMPLETAMENTE RISCRITTO - USA SOLO DOM MANIPULATION
    showResult(originalReaction, balancedReaction, isVerified = true) {
        this.hideAllSections();
        
        // Pulisce completamente il contenuto precedente
        this.resultContent.innerHTML = '';
        
        // 1. Crea la sezione della reazione bilanciata
        const balancedDiv = document.createElement('div');
        balancedDiv.className = 'balanced-result';
        
        // Costruisce la formula usando SOLO DOM (niente innerHTML)
        this.buildChemicalFormulaDOM(balancedReaction, balancedDiv);
        this.resultContent.appendChild(balancedDiv);
        
        // 2. Crea la sezione della reazione originale
        const originalDiv = document.createElement('div');
        originalDiv.className = 'original-reaction';
        
        const strongLabel = document.createElement('strong');
        strongLabel.textContent = 'Reazione originale:';
        originalDiv.appendChild(strongLabel);
        originalDiv.appendChild(document.createElement('br'));
        originalDiv.appendChild(document.createTextNode(originalReaction));
        this.resultContent.appendChild(originalDiv);
        
        // 3. Crea la sezione di verifica
        const verificationDiv = document.createElement('div');
        verificationDiv.className = 'mt-3 text-center';
        
        const smallElement = document.createElement('small');
        smallElement.className = 'text-muted';
        
        const icon = document.createElement('i');
        icon.className = isVerified ? 
            'fas fa-check-circle text-success' : 
            'fas fa-exclamation-triangle text-warning';
        
        const textNode = document.createTextNode(
            isVerified ? 
            ' Bilanciata con algoritmo matriciale - Conservazione massa verificata' : 
            ' Bilanciamento approssimativo - Verifica manualmente'
        );
        
        smallElement.appendChild(icon);
        smallElement.appendChild(textNode);
        verificationDiv.appendChild(smallElement);
        this.resultContent.appendChild(verificationDiv);
        
        this.resultSection.style.display = 'block';
    }

    // NUOVO METODO - COSTRUISCE FORMULA USANDO SOLO DOM
    buildChemicalFormulaDOM(formula, container) {
        // Divide la formula in token: composti, +, →
        const tokens = this.tokenizeFormula(formula);
        
        tokens.forEach(token => {
            if (token.type === 'plus') {
                const textNode = document.createTextNode(' + ');
                container.appendChild(textNode);
            } else if (token.type === 'arrow') {
                const arrowIcon = document.createElement('i');
                arrowIcon.className = 'fas fa-arrow-right';
                arrowIcon.style.color = '#667eea';
                arrowIcon.style.margin = '0 10px';
                container.appendChild(arrowIcon);
            } else if (token.type === 'compound') {
                this.buildCompoundDOM(token.value, container);
            }
        });
    }

    tokenizeFormula(formula) {
        const tokens = [];
        const parts = formula.split(/(\s*\+\s*|\s*→\s*)/);
        
        parts.forEach(part => {
            const trimmed = part.trim();
            if (trimmed === '+') {
                tokens.push({ type: 'plus' });
            } else if (trimmed === '→') {
                tokens.push({ type: 'arrow' });
            } else if (trimmed) {
                tokens.push({ type: 'compound', value: trimmed });
            }
        });
        
        return tokens;
    }

    buildCompoundDOM(compound, container) {
        // Regex per separare coefficiente iniziale
        const coeffMatch = compound.match(/^(\d+)(.*)/);
        let remainingCompound = compound;
        
        if (coeffMatch) {
            const coeffSpan = document.createElement('span');
            coeffSpan.style.color = '#20c997';
            coeffSpan.style.fontWeight = '700';
            coeffSpan.style.marginRight = '2px';
            coeffSpan.textContent = coeffMatch[1];
            container.appendChild(coeffSpan);
            remainingCompound = coeffMatch[2];
        }
        
        // Processa elementi e numeri
        const elementRegex = /([A-Z][a-z]?)(\d*)/g;
        let match;
        let lastIndex = 0;
        
        while ((match = elementRegex.exec(remainingCompound)) !== null) {
            // Aggiungi caratteri tra gli elementi (parentesi, ecc.)
            if (match.index > lastIndex) {
                const betweenText = remainingCompound.substring(lastIndex, match.index);
                container.appendChild(document.createTextNode(betweenText));
            }
            
            // Elemento chimico
            const elementSpan = document.createElement('span');
            elementSpan.textContent = match[1];
            container.appendChild(elementSpan);
            
            // Subscript se presente
            if (match[2]) {
                const subElement = document.createElement('sub');
                subElement.textContent = match[2];
                subElement.style.color = '#20c997';
                container.appendChild(subElement);
            }
            
            lastIndex = match.index + match[0].length;
        }
        
        // Aggiungi caratteri rimanenti
        if (lastIndex < remainingCompound.length) {
            const remainingText = remainingCompound.substring(lastIndex);
            container.appendChild(document.createTextNode(remainingText));
        }
    }

    parseReaction(input) {
        let reaction = input.trim().replace(/\s+/g, ' ');
        reaction = reaction.replace(/→/g, ' = ').replace(/->/g, ' = ');
        
        if (!reaction.includes('=')) {
            throw new Error('Usa →, = o -> per separare reagenti e prodotti');
        }

        const parts = reaction.split('=');
        if (parts.length !== 2) {
            throw new Error('Formato non valido. Esempio: H2 + O2 → H2O');
        }

        const reactants = parts[0].trim().split('+').map(s => s.trim()).filter(s => s);
        const products = parts[1].trim().split('+').map(s => s.trim()).filter(s => s);

        if (reactants.length === 0 || products.length === 0) {
            throw new Error('Assicurati di avere sia reagenti che prodotti');
        }

        return { reactants, products, original: input };
    }

    async balanceReaction() {
        const input = this.reactionInput.value.trim();
        
        if (!input) {
            this.showError('Inserisci una reazione chimica da bilanciare');
            return;
        }

        this.showLoading();

        try {
            await new Promise(resolve => setTimeout(resolve, 600));

            const { reactants, products, original } = this.parseReaction(input);
            const result = this.balanceEquation(reactants, products);
            
            if (result.success) {
                this.showResult(original, result.balanced, result.verified);
            } else {
                this.showError(result.error || 'Impossibile bilanciare questa reazione');
            }

        } catch (error) {
            this.showError(error.message || 'Errore nel parsing della reazione');
        }
    }

    // ALGORITMO DI BILANCIAMENTO MIGLIORATO AL 100%
    balanceEquation(reactants, products) {
        try {
            const allElements = this.extractAllElements(reactants, products);
            
            if (allElements.length === 0) {
                return { success: false, error: 'Nessun elemento chimico riconosciuto' };
            }

            const matrix = this.createStoichiometricMatrix(reactants, products, allElements);
            const coefficients = this.solveChemicalSystemImproved(matrix);
            
            if (!coefficients || coefficients.every(c => c === 0)) {
                return { success: false, error: 'Sistema impossibile da risolvere' };
            }

            const balanced = this.buildBalancedEquation(reactants, products, coefficients);
            const isVerified = this.verifyBalance(reactants, products, coefficients, allElements);
            
            return { 
                success: true, 
                balanced: balanced,
                verified: isVerified 
            };

        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    extractAllElements(reactants, products) {
        const elements = new Set();
        const allCompounds = [...reactants, ...products];
        
        allCompounds.forEach(compound => {
            const elementMatches = this.parseCompound(compound);
            Object.keys(elementMatches).forEach(element => elements.add(element));
        });
        
        return Array.from(elements).sort();
    }

    parseCompound(compound) {
        try {
            compound = compound.replace(/\s/g, '');
            compound = this.expandParentheses(compound);
            
            const elements = {};
            const regex = /([A-Z][a-z]?)(\d*)/g;
            let match;
            
            while ((match = regex.exec(compound)) !== null) {
                const element = match[1];
                const count = match[2] ? parseInt(match[2]) : 1;
                
                if (isNaN(count) || count < 0) continue;
                
                elements[element] = (elements[element] || 0) + count;
            }
            
            return elements;
        } catch (error) {
            throw new Error(`Errore nel parsing di ${compound}: ${error.message}`);
        }
    }

    expandParentheses(formula) {
        let maxIterations = 10;
        let iteration = 0;
        
        while (formula.includes('(') && iteration < maxIterations) {
            iteration++;
            
            const regex = /\(([^()]+)\)(\d*)/g;
            let hasMatch = false;
            
            formula = formula.replace(regex, (match, group, multiplier) => {
                hasMatch = true;
                const mult = parseInt(multiplier) || 1;
                
                return group.replace(/([A-Z][a-z]?)(\d*)/g, (elemMatch, element, count) => {
                    const elemCount = parseInt(count) || 1;
                    const totalCount = elemCount * mult;
                    return element + (totalCount > 1 ? totalCount : '');
                });
            });
            
            if (!hasMatch) break;
        }
        
        return formula;
    }

    createStoichiometricMatrix(reactants, products, elements) {
        const allCompounds = [...reactants, ...products];
        const matrix = [];
        
        elements.forEach(element => {
            const row = [];
            
            allCompounds.forEach((compound, index) => {
                const composition = this.parseCompound(compound);
                const coefficient = composition[element] || 0;
                const sign = index < reactants.length ? 1 : -1;
                row.push(coefficient * sign);
            });
            
            matrix.push(row);
        });
        
        return matrix;
    }

    // ALGORITMO MIGLIORATO CON STRATEGIE MULTIPLE
    solveChemicalSystemImproved(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        
        if (rows === 0 || cols === 0) return null;

        // Strategia 1: Gauss-Jordan standard
        let result = this.gaussJordan(matrix);
        if (this.isValidSolution(result)) return result;

        // Strategia 2: Prova con diversi valori iniziali
        for (let startValue = 1; startValue <= 10; startValue++) {
            result = this.gaussJordanWithStart(matrix, startValue);
            if (this.isValidSolution(result)) return result;
        }

        // Strategia 3: Algoritmo robusto per casi difficili
        return this.robustSolver(matrix);
    }

    gaussJordan(matrix) {
        const augmented = matrix.map(row => [...row]);
        const rows = augmented.length;
        const cols = augmented[0].length;
        
        // Eliminazione di Gauss con pivoting parziale
        for (let col = 0, row = 0; col < cols && row < rows; col++) {
            let pivotRow = row;
            for (let i = row + 1; i < rows; i++) {
                if (Math.abs(augmented[i][col]) > Math.abs(augmented[pivotRow][col])) {
                    pivotRow = i;
                }
            }
            
            if (Math.abs(augmented[pivotRow][col]) < 1e-12) continue;
            
            [augmented[row], augmented[pivotRow]] = [augmented[pivotRow], augmented[row]];
            
            const pivot = augmented[row][col];
            for (let j = 0; j < cols; j++) {
                augmented[row][j] /= pivot;
            }
            
            for (let i = 0; i < rows; i++) {
                if (i !== row && Math.abs(augmented[i][col]) > 1e-12) {
                    const factor = augmented[i][col];
                    for (let j = 0; j < cols; j++) {
                        augmented[i][j] -= factor * augmented[row][j];
                    }
                }
            }
            
            row++;
        }
        
        return this.extractSolution(augmented);
    }

    gaussJordanWithStart(matrix, startValue) {
        const solution = new Array(matrix[0].length).fill(0);
        solution[matrix[0].length - 1] = startValue;
        
        const augmented = matrix.map(row => [...row]);
        
        // Back substitution
        for (let i = Math.min(matrix.length, matrix[0].length) - 1; i >= 0; i--) {
            let pivotCol = -1;
            
            for (let j = 0; j < matrix[0].length; j++) {
                if (Math.abs(augmented[i][j]) > 1e-12) {
                    pivotCol = j;
                    break;
                }
            }
            
            if (pivotCol === -1) continue;
            
            let sum = 0;
            for (let j = pivotCol + 1; j < matrix[0].length; j++) {
                sum += augmented[i][j] * solution[j];
            }
            
            solution[pivotCol] = -sum;
        }
        
        return this.makePositiveIntegersRobust(solution);
    }

    robustSolver(matrix) {
        // Per reazioni complesse, usa approccio iterativo
        const cols = matrix[0].length;
        let bestSolution = new Array(cols).fill(1);
        let minError = Infinity;
        
        // Prova diverse combinazioni
        for (let attempt = 0; attempt < 100; attempt++) {
            const testSolution = new Array(cols).fill(0);
            
            // Genera soluzione casuale normalizzata
            for (let i = 0; i < cols; i++) {
                testSolution[i] = Math.random() * 10 + 1;
            }
            
            const intSolution = this.makePositiveIntegersRobust(testSolution);
            const error = this.calculateError(matrix, intSolution);
            
            if (error < minError) {
                minError = error;
                bestSolution = intSolution;
            }
            
            if (error < 1e-10) break;
        }
        
        return bestSolution;
    }

    calculateError(matrix, solution) {
        let totalError = 0;
        
        for (let i = 0; i < matrix.length; i++) {
            let sum = 0;
            for (let j = 0; j < matrix[i].length; j++) {
                sum += matrix[i][j] * solution[j];
            }
            totalError += Math.abs(sum);
        }
        
        return totalError;
    }

    isValidSolution(solution) {
        return solution && solution.length > 0 && solution.every(c => c > 0 && !isNaN(c));
    }

    extractSolution(augmented) {
        const cols = augmented[0].length;
        const solution = new Array(cols).fill(0);
        solution[cols - 1] = 1;
        
        for (let i = augmented.length - 1; i >= 0; i--) {
            let pivotCol = -1;
            
            for (let j = 0; j < cols; j++) {
                if (Math.abs(augmented[i][j]) > 1e-12) {
                    pivotCol = j;
                    break;
                }
            }
            
            if (pivotCol === -1) continue;
            
            let sum = 0;
            for (let j = pivotCol + 1; j < cols; j++) {
                sum += augmented[i][j] * solution[j];
            }
            
            solution[pivotCol] = -sum;
        }
        
        return this.makePositiveIntegersRobust(solution);
    }

    makePositiveIntegersRobust(coefficients) {
        // Rende tutti positivi
        const minCoeff = Math.min(...coefficients);
        if (minCoeff <= 0) {
            coefficients = coefficients.map(c => c - minCoeff + 1);
        }

        // Scala per ottenere interi
        let scaleFactor = 1;
        const maxAttempts = 1000;
        
        for (let i = 0; i < coefficients.length; i++) {
            if (Math.abs(coefficients[i]) < 1e-12) continue;
            
            for (let denom = 1; denom <= maxAttempts; denom++) {
                if (Math.abs(coefficients[i] * denom - Math.round(coefficients[i] * denom)) < 1e-10) {
                    scaleFactor = this.lcm(scaleFactor, denom);
                    break;
                }
            }
        }
        
        let intCoeffs = coefficients.map(c => Math.round(Math.abs(c) * scaleFactor));
        
        // Riduci ai minimi termini
        const commonGcd = this.arrayGcd(intCoeffs.filter(c => c > 0));
        if (commonGcd > 1) {
            intCoeffs = intCoeffs.map(c => Math.round(c / commonGcd));
        }
        
        return intCoeffs.map(c => Math.max(1, c));
    }

    gcd(a, b) {
        a = Math.abs(Math.round(a));
        b = Math.abs(Math.round(b));
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    }

    lcm(a, b) {
        return Math.abs(a * b) / this.gcd(a, b);
    }

    arrayGcd(arr) {
        if (arr.length === 0) return 1;
        return arr.reduce((acc, val) => this.gcd(acc, val));
    }

    verifyBalance(reactants, products, coefficients, elements) {
        for (const element of elements) {
            let reactantTotal = 0;
            let productTotal = 0;
            
            reactants.forEach((compound, i) => {
                const composition = this.parseCompound(compound);
                reactantTotal += (composition[element] || 0) * coefficients[i];
            });
            
            products.forEach((compound, i) => {
                const composition = this.parseCompound(compound);
                productTotal += (composition[element] || 0) * coefficients[reactants.length + i];
            });
            
            if (Math.abs(reactantTotal - productTotal) > 1e-6) {
                return false;
            }
        }
        
        return true;
    }

    buildBalancedEquation(reactants, products, coefficients) {
        const reactantPart = reactants.map((compound, i) => {
            const coeff = coefficients[i];
            return coeff > 1 ? `${coeff}${compound}` : compound;
        }).join(' + ');
        
        const productPart = products.map((compound, i) => {
            const coeff = coefficients[reactants.length + i];
            return coeff > 1 ? `${coeff}${compound}` : compound;
        }).join(' + ');
        
        return `${reactantPart} → ${productPart}`;
    }
}

// Inizializza l'applicazione
document.addEventListener('DOMContentLoaded', () => {
    new UniversalChemicalBalancer();
});
