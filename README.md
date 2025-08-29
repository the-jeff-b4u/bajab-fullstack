# BFHL REST API

A Node.js REST API that processes arrays of mixed data types and returns categorized results.

## 🚀 Features

- Processes arrays containing numbers, alphabets, and special characters
- Categorizes data into odd numbers, even numbers, alphabets, and special characters
- Calculates sum of all numbers
- Creates concatenated string with alternating caps in reverse order
- Handles edge cases and errors gracefully
- CORS enabled for cross-origin requests

## 📋 API Specification

### Endpoint
- **Method**: POST
- **Route**: `/bfhl`
- **Status Code**: 200 (Success)

### Request Body
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

### Response Format
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Development
1. Clone the repository
```bash
git clone <your-repo-url>
cd bfhl-api
```

2. Install dependencies
```bash
npm install
```

3. Update user details in `server.js`:
```javascript
const USER_DETAILS = {
    full_name: "your_name", // lowercase
    birth_date: "ddmmyyyy", // your birth date
    email: "your@email.com",
    roll_number: "YOUR123"
};
```

4. Start the development server
```bash
npm run dev
```

5. Test the API
```bash
npm test
```

The API will be available at `http://localhost:3000/bfhl`

## 🌐 Deployment Options

### 1. Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### 2. Railway Deployment
1. Connect your GitHub repo to Railway
2. Deploy automatically on push

### 3. Render Deployment
1. Connect your GitHub repo to Render
2. Use the provided `render.yaml` configuration

### 4. Heroku Deployment
```bash
heroku create your-app-name
git push heroku main
```

## 🧪 Testing

### Manual Testing
Use tools like Postman or curl:

```bash
curl -X POST https://your-api-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```

### Automated Testing
Run the included test suite:
```bash
npm test
```

## 📁 Project Structure

```
bfhl-api/
├── server.js          # Main API server
├── package.json       # Dependencies
├── test.js           # Test cases
├── vercel.json       # Vercel config
├── railway.toml      # Railway config
├── render.yaml       # Render config
├── Dockerfile        # Docker config
└── README.md         # Documentation
```

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

### User Details
Update the `USER_DETAILS` object in `server.js` with your information:
- `full_name`: Your full name in lowercase with underscores
- `birth_date`: Your birth date in ddmmyyyy format
- `email`: Your email address
- `roll_number`: Your college roll number

## 🐛 Error Handling

The API handles various error scenarios:
- Invalid input data
- Missing data array
- Internal server errors
- Invalid routes (404)

## 📝 API Examples

### Example 1
**Request:**
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Example 2
**Request:**
```json
{
  "data": ["2","a", "y", "4", "&", "-", "*", "5","92","b"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["5"],
  "even_numbers": ["2","4","92"],
  "alphabets": ["A", "Y", "B"],
  "special_characters": ["&", "-", "*"],
  "sum": "103",
  "concat_string": "ByA"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues or questions, please create an issue in the GitHub repository.
