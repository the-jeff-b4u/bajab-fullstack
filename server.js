const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

const USER_DETAILS = {
    full_name: "jeffrick_aldho", 
    birth_date: "09052004",
    email: "jeffrickaldho@gmail.com",
    roll_number: "22BCT0353" 
};

// Helper function to check if a character is a number
const isNumber = (char) => {
    return !isNaN(char) && !isNaN(parseFloat(char));
};

// Helper function to check if a character is alphabetic
const isAlphabet = (char) => {
    return /^[A-Za-z]$/.test(char);
};

// Helper function to check if a character is a special character
const isSpecialCharacter = (char) => {
    return !/^[A-Za-z0-9]$/.test(char);
};

// Helper function to create alternating caps string
const createAlternatingCapsString = (alphabets) => {
    // Extract all alphabetic characters from the input
    let allChars = [];
    
    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlphabet(char)) {
                allChars.push(char.toLowerCase());
            }
        }
    });
    
    // Reverse the array
    allChars.reverse();
    
    // Apply alternating caps (start with uppercase for first char)
    let result = '';
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toUpperCase(); // Even index (0, 2, 4...) -> uppercase
        } else {
            result += allChars[i].toLowerCase(); // Odd index (1, 3, 5...) -> lowercase
        }
    }
    
    return result;
};

// Main POST endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input: 'data' should be an array"
            });
        }
        
        // Initialize arrays
        let oddNumbers = [];
        let evenNumbers = [];
        let alphabets = [];
        let specialCharacters = [];
        let sum = 0;
        
        // Process each item in the data array
        data.forEach(item => {
            const itemStr = String(item);
            
            // Check if entire item is a number (must be returned as string)
            if (isNumber(itemStr)) {
                const num = parseInt(itemStr);
                if (num % 2 === 0) {
                    evenNumbers.push(itemStr); // Keep as string
                } else {
                    oddNumbers.push(itemStr); // Keep as string
                }
                sum += num;
            }
            // Check if entire item contains only alphabets
            else if (itemStr.split('').every(char => isAlphabet(char))) {
                alphabets.push(itemStr.toUpperCase());
            }
            // Check if entire item contains only special characters
            else if (itemStr.split('').every(char => isSpecialCharacter(char))) {
                specialCharacters.push(itemStr);
            }
            // Handle mixed items (like "ABcD" which contains alphabets)
            else {
                // Check if it contains any alphabets
                if (itemStr.split('').some(char => isAlphabet(char))) {
                    alphabets.push(itemStr.toUpperCase());
                }
                // Check for numbers within the item
                for (let char of itemStr) {
                    if (isNumber(char)) {
                        const num = parseInt(char);
                        if (num % 2 === 0) {
                            evenNumbers.push(char); // Keep as string
                        } else {
                            oddNumbers.push(char); // Keep as string
                        }
                        sum += num;
                    } else if (isSpecialCharacter(char)) {
                        specialCharacters.push(char);
                    }
                }
            }
        });
        
        // Create the concatenation string with alternating caps
        const concatString = createAlternatingCapsString(alphabets);
        
        // Create user_id
        const userId = `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`;
        
        // Create response
        const response = {
            is_success: true,
            user_id: userId,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(),
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'BFHL API is running'
    });
});

// Handle invalid routes
app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        message: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;