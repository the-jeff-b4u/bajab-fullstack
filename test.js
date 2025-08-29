// Test file to verify the API functionality
const testCases = [
    {
        name: "Example A",
        input: {
            "data": ["a","1","334","4","R", "$"]
        },
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334","4"],
            alphabets: ["A","R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    },
    {
        name: "Example B",
        input: {
            "data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]
        },
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2","4","92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103",
            concat_string: "ByA"
        }
    },
    {
        name: "Example C",
        input: {
            "data": ["A","ABcD","DOE"]
        },
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A","ABCD","DOE"],
            special_characters: [],
            sum: "0",
            concat_string: "EoDdCbAa"
        }
    }
];

// Function to test the API
async function runTests() {
    const API_URL = 'http://localhost:3000/bfhl';
    
    for (let testCase of testCases) {
        console.log(`\n🧪 Testing ${testCase.name}:`);
        console.log('Input:', JSON.stringify(testCase.input, null, 2));
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(testCase.input)
            });
            
            const result = await response.json();
            console.log('Response:', JSON.stringify(result, null, 2));
            
            // Verify key fields
            console.log('\n✅ Verification:');
            console.log(`Odd numbers match: ${JSON.stringify(result.odd_numbers) === JSON.stringify(testCase.expected.odd_numbers)}`);
            console.log(`Even numbers match: ${JSON.stringify(result.even_numbers) === JSON.stringify(testCase.expected.even_numbers)}`);
            console.log(`Alphabets match: ${JSON.stringify(result.alphabets) === JSON.stringify(testCase.expected.alphabets)}`);
            console.log(`Sum match: ${result.sum === testCase.expected.sum}`);
            console.log(`Concat string match: ${result.concat_string === testCase.expected.concat_string}`);
            
        } catch (error) {
            console.error('❌ Test failed:', error.message);
        }
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    console.log('🚀 Starting API tests...');
    console.log('Make sure the server is running on http://localhost:3000');
    
    setTimeout(() => {
        runTests().catch(console.error);
    }, 1000);
}

module.exports = { testCases, runTests };