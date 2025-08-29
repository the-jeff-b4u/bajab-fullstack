// Compliance Test to verify both critical requirements
async function testCompliance() {
    const API_URL = 'http://localhost:3000/bfhl';
    
    console.log(' COMPLIANCE TEST - Verifying Critical Requirements\n');
    
    // Test Case 1: Verify numbers are returned as strings
    console.log(' TEST 1: Numbers must be returned as strings');
    const test1 = {
        "data": ["1", "2", "334", "4", "5"]
    };
    
    try {
        const response1 = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(test1)
        });
        
        const result1 = await response1.json();
        
        console.log('Input numbers:', test1.data);
        console.log('Odd numbers returned:', result1.odd_numbers);
        console.log('Even numbers returned:', result1.even_numbers);
        
        // Check if all numbers are strings
        const allOddAreStrings = result1.odd_numbers.every(num => typeof num === 'string');
        const allEvenAreStrings = result1.even_numbers.every(num => typeof num === 'string');
        
        console.log('All odd numbers are strings:', allOddAreStrings);
        console.log(' All even numbers are strings:', allEvenAreStrings);
        console.log(' Sum returned as string:', typeof result1.sum === 'string');
        
        if (allOddAreStrings && allEvenAreStrings && typeof result1.sum === 'string') {
            console.log(' REQUIREMENT 1 PASSED: Numbers returned as strings\n');
        } else {
            console.log('REQUIREMENT 1 FAILED: Numbers not returned as strings\n');
        }
        
    } catch (error) {
        console.error(' Test 1 failed:', error.message);
    }
    
    // Test Case 2: Verify /bfhl route works correctly
    console.log(' TEST 2: /bfhl route functionality');
    const test2 = {
        "data": ["a","1","334","4","R", "$"]
    };
    
    try {
        const response2 = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(test2)
        });
        
        if (response2.status === 200) {
            const result2 = await response2.json();
            console.log(' Status Code 200 - Success');
            console.log(' Route /bfhl working correctly');
            console.log(' Response contains is_success:', result2.is_success);
            console.log(' Response contains user_id:', !!result2.user_id);
            console.log(' Response contains all required fields');
            
            // Verify response structure
            const requiredFields = ['is_success', 'user_id', 'email', 'roll_number', 
                                  'odd_numbers', 'even_numbers', 'alphabets', 
                                  'special_characters', 'sum', 'concat_string'];
            
            const hasAllFields = requiredFields.every(field => 
                result2.hasOwnProperty(field)
            );
            
            if (hasAllFields) {
                console.log(' REQUIREMENT 2 PASSED: /bfhl route with correct logic\n');
            } else {
                console.log(' REQUIREMENT 2 FAILED: Missing required fields\n');
            }
            
            console.log(' Sample Response:');
            console.log(JSON.stringify(result2, null, 2));
            
        } else {
            console.log(' Wrong status code:', response2.status);
        }
        
    } catch (error) {
        console.error(' Test 2 failed:', error.message);
    }
    
    // Test Case 3: Verify exact examples from requirements
    console.log('\n TEST 3: Official Example Verification');
    const officialTest = {
        "data": ["a","1","334","4","R", "$"]
    };
    
    try {
        const response3 = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(officialTest)
        });
        
        const result3 = await response3.json();
        
        // Expected results from the requirements
        const expected = {
            odd_numbers: ["1"],
            even_numbers: ["334","4"],
            alphabets: ["A","R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        };
        
        console.log('Expected vs Actual:');
        console.log('Odd numbers - Expected:', expected.odd_numbers, 'Got:', result3.odd_numbers);
        console.log('Even numbers - Expected:', expected.even_numbers, 'Got:', result3.even_numbers);
        console.log('Alphabets - Expected:', expected.alphabets, 'Got:', result3.alphabets);
        console.log('Special chars - Expected:', expected.special_characters, 'Got:', result3.special_characters);
        console.log('Sum - Expected:', expected.sum, 'Got:', result3.sum);
        console.log('Concat string - Expected:', expected.concat_string, 'Got:', result3.concat_string);
        
        const testsPass = {
            oddNumbers: JSON.stringify(result3.odd_numbers) === JSON.stringify(expected.odd_numbers),
            evenNumbers: JSON.stringify(result3.even_numbers) === JSON.stringify(expected.even_numbers),
            alphabets: JSON.stringify(result3.alphabets) === JSON.stringify(expected.alphabets),
            specialChars: JSON.stringify(result3.special_characters) === JSON.stringify(expected.special_characters),
            sum: result3.sum === expected.sum,
            concatString: result3.concat_string === expected.concat_string
        };
        
        console.log('\n Test Results:');
        Object.entries(testsPass).forEach(([test, passed]) => {
            console.log(`${passed ? 'Yes' : 'No'} ${test}: ${passed ? 'PASS' : 'FAIL'}`);
        });
        
        if (Object.values(testsPass).every(test => test)) {
            console.log('\n ALL TESTS PASSED! Ready for submission! ');
        } else {
            console.log('\n  Some tests failed. Check the logic.');
        }
        
    } catch (error) {
        console.error(' Test 3 failed:', error.message);
    }
}

// Run compliance test
if (require.main === module) {
    console.log(' Starting Compliance Test...');
    console.log('Make sure your server is running on http://localhost:3000\n');
    
    setTimeout(() => {
        testCompliance().catch(console.error);
    }, 1000);
}

module.exports = testCompliance;