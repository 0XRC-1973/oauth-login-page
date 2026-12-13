# 🔐 Modern Login Page — Firebase Authentication

A sleek, responsive, and interactive **Login & Sign-Up Page** built with **Vanilla JavaScript**, **Modern CSS**, and **Firebase Authentication**. Designed with an editorial split-card layout, subtle micro-interactions, and real-time OAuth support for **Google**, **GitHub**, and **Email/Password**.

## 📸 Preview

> *Tip: Replace the line below with a screenshot of your live project (e.g., `./preview.png`).*

## ✨ Key Features

### 🔑 Authentication (Powered by Firebase)

* **Google Sign-In:** One-click real OAuth popup authentication.

* **GitHub Sign-In:** Integrated GitHub OAuth login flow.

* **Email & Password Auth:** Complete Sign In and Sign Up flows with display name profile updates.

* **Forgot Password:** Sends real password reset emails via Firebase.

* **Friendly Error Handling:** Maps Firebase error codes into clean, readable user messages.

### 🎨 UI / UX & Micro-Interactions

* **Split-Card Editorial Design:** Dark emerald-accented hero panel paired with a clean minimalist form.

* **Mouse-Tracking Spotlight:** Dynamic radial glow effect that follows the cursor across the hero card.

* **Live Password Strength Meter:** Real-time 4-level strength indicator (`Weak`, `Fair`, `Good`, `Strong`) during Sign Up.

* **Smooth Animations:** Animated tab indicator, hero copy fade-slide transitions, loading spinner on submit, and validation error shake effect.

* **Password Visibility Toggle:** Custom inline SVG eye icon to toggle password visibility.

* **Fully Responsive & Accessible:** Mobile-first adaptations, `aria-*` attributes, keyboard-navigable tabs, and `prefers-reduced-motion` support.

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, Grid, Keyframe Animations)

* **Logic:** Vanilla JavaScript (ES6 Modules)

* **Backend / Auth:** Firebase Authentication v11 (Modular Web SDK)

* **Typography:** Google Fonts (`Newsreader` & `Inter`)

## 📂 Project Structure

```
firebase-login-page/
├── index.html      # Semantic HTML structure & form layout
├── style.css       # Styling, responsive rules & micro-interactions
├── script.js       # Firebase Auth integration, validation & UI logic
└── README.md       # Project documentation

```

## 🚀 Getting Started

### Prerequisites

* A code editor like **VS Code** with the **Live Server** extension (or any local HTTP server).

* A free [Firebase](https://console.firebase.google.com/) account.

* A [GitHub](https://github.com/) account (if enabling GitHub OAuth).

> **Note:** Do not open `index.html` directly via `file://`. ES Modules and Firebase Auth popups require a local server (`http://localhost` or `http://127.0.0.1`).

### 1. Clone the Repository

```
git clone https://github.com/0XRC-1973/oauth-login-page.git
```

### 2. Firebase Project Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.

2. Click **Add app** → **Web (`</>`)**, register your app, and copy the `firebaseConfig` object.

3. Open `script.js` and replace the `firebaseConfig` object at the top with your own credentials:

```
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

```

### 3. Enable Sign-In Providers

In the Firebase Console, go to **Build → Authentication → Sign-in method** and enable:

1. **Email/Password:** Toggle **Enable** and click **Save**.

2. **Google:** Toggle **Enable**, select your support email, and click **Save**.

3. **GitHub:**

   * Toggle **Enable** and copy the **Authorization callback URL** (`https://<your-project>.firebaseapp.com/__/auth/handler`).

   * Go to **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**.

   * Set **Homepage URL** to `http://localhost:5500` (or your live domain) and paste the Firebase callback URL into **Authorization callback URL**.

   * Register the app, copy the **Client ID**, generate a **Client Secret**, and paste both back into Firebase → **Save**.

### 4. Authorize Local / Live Domains

In Firebase Console → **Authentication → Settings → Authorized domains**:

* `localhost` is authorized by default.

* If using VS Code Live Server (`127.0.0.1`), add `127.0.0.1` to the list.

* When deploying (Vercel, Netlify, GitHub Pages), add your production domain here as well.

### 5. Run Locally

Open the project folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

## 🔒 Security Note

Firebase client-side `apiKey` and config values are designed to be public in web apps—security is enforced via **Firebase Authentication Authorized Domains** and **Security Rules**. Never expose your GitHub OAuth **Client Secret** in frontend code (it stays safely inside Firebase Console).

## 🗺️ Future Enhancements

* \[ \] Persistent session handling with `onAuthStateChanged`

* \[ \] Post-login user profile card / dashboard redirect

* \[ \] Sign Out functionality

* \[ \] Dark / Light theme toggle

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork this repository and submit a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**

* GitHub: [@your-username](https://github.com/your-username)

* LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/your-profile)
