# AttendancePro 🎓

![AttendancePro](public/assats/ap-logo-main%20png.png)

A modern, highly accurate academic attendance calculator designed to help students track their lectures, labs, and plan their skips safely. AttendancePro goes beyond simple percentage calculators by factoring in real-world academic constraints like working days, public holidays, lab sessions, and exact start/end dates.

## ✨ Features

- **Precision Calculations**: Enter exact percentages or approximate ranges, and get precise "lectures needed" or "skip allowances".
- **Lab Integration**: Accounts for labs seamlessly—tell the app which days you have labs and their lecture equivalents, and it factors them into your daily lecture count.
- **Holiday Engine**: Import all major Indian public holidays with a single click, or manually mark specific dates like mid-sems or college fests. The calculator dynamically excludes these from your working days.
- **Smart Validation**: Impossible attendance targets are automatically detected (e.g., if you physically cannot reach 75% even if you attend all remaining classes).
- **Responsive & Premium UI**: Built with a sleek, minimalist dark/light adaptable interface with smooth, GPU-accelerated animations.
- **Privacy First**: All calculations are done server-side without requiring a login or storing personal data. Your preferences are saved locally on your device.

## 🚀 Tech Stack

- **Frontend**: Vanilla HTML/JS, TailwindCSS for styling.
- **Backend**: Node.js, Express.js.
- **Architecture**: REST API with robust server-side validation and modularized date/math helpers.

## 💻 Running Locally

To run AttendancePro on your local machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/attendance-pro.git
   cd attendance-pro
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## 🧪 Testing

The backend business logic (date constraints, lab equivalence mapping, and edge-case attendance math) is fully covered by automated tests.

Run the test suite using:
```bash
npm test
```

## 🤝 Contributing

Pull requests are welcome! If you find a bug or want to suggest an improvement, please open an issue first.

## 📄 License

This project is open-source and available under the ISC License.
